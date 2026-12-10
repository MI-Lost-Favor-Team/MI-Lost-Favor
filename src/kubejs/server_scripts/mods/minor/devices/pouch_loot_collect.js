BlockEvents.rightClicked(event => {
    const { block, player, server } = event

    if (!block.id.startsWith("lootr:") && !(block.entity && block.entity.lootTable)) return

    const pouchHandler = $DevicesPouchHandler.get(player)
    if (!pouchHandler.getPouch().hasTag("devices:pouch")) return

    server.scheduleInTicks(1, () => {
        const menu = player.containerMenu
        if (menu.containerId == 0) return

        let collected = false
        let slot, coins, rest

        for (let i = 0; i < menu.slots.size() - 36; i++) {
            slot = menu.slots.get(i)
            coins = slot.getItem()
            if (!coins.hasTag("devices:coins")) continue

            rest = pouchHandler.PickupCoins(coins.copy())
            if (rest.count == coins.count) continue

            slot.set(rest)
            collected = true
        }

        if (collected) $DevicesPouchItem.playCollectSound(player, pouchHandler.getPouch())
    })
})
