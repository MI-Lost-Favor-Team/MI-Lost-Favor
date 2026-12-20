ServerEvents.generateData('after_mods', event => {
    const slots = [
        { id: 'tool_belt', cosmetic: true },
        { id: 'backpack', cosmetic: true },
        { id: 'atlas', cosmetic: false },
        { id: 'pocket_lamp', cosmetic: false }
    ]

    slots.forEach(slot => {
        event.addCurioSlot(slot.id)
            .order(10000)
            .icon(`milf:slot/${slot.id}`)
            .size(1)
            .addCosmetic(slot.cosmetic)
    })

    event.addCurioEntity('milf_player')
        .player()
        .slots('tool_belt', 'backpack', 'atlas', 'pocket_lamp')
})
