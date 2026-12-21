let unlocks = global.TRINKET_UNLOCKS
let hintColor = "#9ea5d6"

let isQuestDone = id => {
    let state = String($EqClientQuests.state(id))
    return state == "COMPLETED" || state == "CLAIMED"
}

let isQuestOpen = id => {
    let state = String($EqClientQuests.state(id))
    return state == "AVAILABLE" || state == "IN_PROGRESS"
}

let hasUnlock = slot => unlocks.some(u => u.slot == slot)

let pickUnlock = list => {
    for (let unlock of list) {
        if (isQuestOpen(unlock.quest)) return unlock
    }
    return list[0]
}

let getTrinketUnlock = item => {
    let player = Client.player
    let curios = player ? $CuriosApi.getCuriosInventory(player).orElse(null) : null
    if (!curios || item.isEmpty()) return null

    let slots = []
    for (let slot of $CuriosApi.getItemStackSlots(item, player).keySet()) slots.push(String(slot))
    if (slots.indexOf("curio") >= 0) return null

    let locked = unlocks.filter(u => slots.indexOf(u.slot) >= 0 && !isQuestDone(u.quest))
    if (!locked.length) return null

    let hasSlot = slots.some(slot => {
        let handler = curios.getStacksHandler(slot).orElse(null)
        return handler && handler.getSlots() > 0
    })

    return {
        slots: slots.filter(hasUnlock),
        locked: locked,
        quest: pickUnlock(locked).quest,
        hasSlot: hasSlot
    }
}

let hoveredItem = () => {
    let screen = Client.screen
    let slot = screen instanceof $AbstractContainerScreen ? screen.getSlotUnderMouse() : null
    return slot && slot.hasItem() ? slot.getItem() : null
}

let questTitle = id => {
    let quest = $EqClientQuests.book().quest(id)
    if (!quest) return Component.literal(id)

    let title = String(quest.title() || "")
    let langKey = title.match(/^<lang key=(.+)>$/)
    if (langKey) return Component.translatable(langKey[1])
    if (title) return Component.literal(title)

    let iconId = String(quest.icon()).split("{")[0]
    return Item.of(iconId).getHoverName()
}

let slotNames = slots => {
    let text = Component.empty()
    slots.forEach((slot, i) => {
        if (i > 0) text.append(", ")
        text.append(Component.translatable("curios.identifier." + slot))
    })
    return text
}

let markUnavailable = (line, quest) => {
    if (!isQuestOpen(quest)) line.append(Component.translatable("milf.trinket_unlock.not_available").darkGray())
    return line
}

let slotLine = (slot, locked) => {
    let left = locked.filter(u => u.slot == slot)
    if (!left.length) return Component.translatable("milf.trinket_unlock.slot_done", slotNames([slot])).darkGray()

    let quest = pickUnlock(left).quest
    let line = Component.translatable("milf.trinket_unlock.slot_quest", slotNames([slot]), questTitle(quest), String(left.length))
    return markUnavailable(line.gray(), quest)
}

ItemEvents.modifyTooltips(event => {
    event.modify("*", tooltip => tooltip.dynamic("milf:trinket_unlock_hint"))
})

ItemEvents.dynamicTooltips("milf:trinket_unlock_hint", event => {
    let info = getTrinketUnlock(event.item)
    if (!info || !$EqClientQuests.book().quest(info.quest)) return

    let manySlots = info.slots.length > 1
    let showAll = manySlots && $Screen.hasControlDown()
    let questSlots = info.locked.filter(u => u.quest == info.quest).map(u => u.slot)
    let lockedKey = questSlots.length > 1 ? "milf.trinket_unlock.locked_many" : "milf.trinket_unlock.locked"
    let title = questTitle(info.quest)

    if (showAll) {
        info.slots.forEach(slot => event.add(slotLine(slot, info.locked)))
    } else if (!info.hasSlot) {
        event.add(Component.translatable(lockedKey, slotNames(questSlots)).gray())
        event.add(markUnavailable(Component.translatable("milf.trinket_unlock.quest", title).gray(), info.quest))
    } else {
        event.add(Component.translatable("milf.trinket_unlock.extra", String(info.locked.length)).gray())
        event.add(markUnavailable(Component.translatable("milf.trinket_unlock.next", title, slotNames(questSlots)).gray(), info.quest))
    }

    if (!hoveredItem()) return

    event.add(Component.translatable("milf.trinket_unlock.press", "G").color(hintColor))
    if (manySlots && !showAll) event.add(Component.translatable("milf.trinket_unlock.all_slots", "Ctrl").color(hintColor))
})

NativeEvents.onEvent($ScreenEvent$KeyPressed$Pre, event => {
    if (event.getKeyCode() != $GLFW.GLFW_KEY_G) return
    if (event.getScreen().getFocused() instanceof $EditBox) return

    let item = hoveredItem()
    let info = item ? getTrinketUnlock(item) : null
    if (!info) return

    $EqQuestBookApi.selectQuest(info.quest)
    event.setCanceled(true)
})
