BlockEvents.rightClicked('apothic_enchanting:apothic_enchanting_table', event => {
    const { player, item, block, level } = event
    if (item.id != 'ars_elemental:wraith_charm') return
    if (level.isClientSide()) return

    block.set('ars_elemental:wraith_altar')
    if (!player.isCreative()) item.shrink(1)
    player.swing(event.hand, true)
    event.cancel()
})

LootJS.lootTables(event => {
    event.getLootTable('ars_elemental:blocks/wraith_altar')
        .replaceItem(ItemFilter.item('minecraft:enchanting_table', false), 'apothic_enchanting:apothic_enchanting_table', true)
})
