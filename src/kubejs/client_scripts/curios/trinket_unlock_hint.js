let trinketUnlocks = global.TRINKET_UNLOCKS

let questDone = id => /^(COMPLETED|CLAIMED)$/.test(String($EqClientQuests.state(id)))
let questOpen = id => /^(AVAILABLE|IN_PROGRESS)$/.test(String($EqClientQuests.state(id)))

let getTrinketUnlock = item => {
    let player = Client.player
    let curios = player ? $CuriosApi.getCuriosInventory(player).orElse(null) : null
    let slots, slot, handler, i
    let hasSlot = false
    let left = []

    if (!curios || item.isEmpty()) return null

    slots = $CuriosApi.getItemStackSlots(item, player).keySet().toArray()

    for (i = 0; i < slots.length; i++) {
        slot = String(slots[i])
        if (slot == "curio") return null

        handler = curios.getStacksHandler(slot).orElse(null)
        if (handler && handler.getSlots() > 0) hasSlot = true
        if (!left.length) left = trinketUnlocks.filter(u => u.slot == slot && !questDone(u.quest))
    }

    if (!left.length) return null

    return {
        unlock: left.filter(u => questOpen(u.quest))[0] || left[0],
        first: !hasSlot,
        left: left.length
    }
}

let hoveredItem = () => {
    let screen = Client.screen
    let slot = screen instanceof $AbstractContainerScreen ? screen.getSlotUnderMouse() : null
    return slot && slot.hasItem() ? slot.getItem() : null
}

let questTitle = quest => {
    let title = String(quest.title() || "")
    let key = title.match(/^<lang key=(.+)>$/)

    if (key) return Component.translatable(key[1])
    return title ? Component.literal(title) : Item.of(String(quest.icon()).split("{")[0]).getHoverName()
}

ItemEvents.modifyTooltips(event => {
    event.modify("*", tooltip => tooltip.dynamic("milf:trinket_unlock_hint"))
})

ItemEvents.dynamicTooltips("milf:trinket_unlock_hint", event => {
    let found = getTrinketUnlock(event.item)
    let quest = found ? $EqClientQuests.book().quest(found.unlock.quest) : null
    let slotName, line

    if (!quest) return

    slotName = Component.translatable("curios.identifier." + found.unlock.slot)

    if (found.first) {
        event.add(Component.translatable("milf.trinket_unlock.locked", slotName).gray())
        line = Component.translatable("milf.trinket_unlock.quest", questTitle(quest)).gray()
    } else {
        event.add(Component.translatable("milf.trinket_unlock.extra", slotName, String(found.left)).gray())
        line = Component.translatable("milf.trinket_unlock.next", questTitle(quest)).gray()
    }

    if (!questOpen(found.unlock.quest)) line.append(Component.translatable("milf.trinket_unlock.not_available").darkGray())
    event.add(line)

    if (hoveredItem()) event.add(Component.translatable("milf.trinket_unlock.press", "G").color("#9ea5d6"))
})

NativeEvents.onEvent($ScreenEvent$KeyPressed$Pre, event => {
    let item, found

    if (event.getKeyCode() != $GLFW.GLFW_KEY_G) return
    if (event.getScreen().getFocused() instanceof $EditBox) return

    item = hoveredItem()
    found = item ? getTrinketUnlock(item) : null
    if (!found) return

    $EqQuestBookApi.selectQuest(found.unlock.quest)
    event.setCanceled(true)
})
