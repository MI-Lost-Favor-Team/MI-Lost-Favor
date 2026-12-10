ItemEvents.rightClicked(event => {
    const { player, item, hand } = event
    if (!item.hasTag("devices:coins")) return

    const pouchHandler = $DevicesPouchHandler.get(player)
    const pouch = pouchHandler.getPouch()
    if (!pouch.hasTag("devices:pouch")) return

    const rest = pouchHandler.PickupCoins(item.copy())
    if (rest.count == item.count) return

    player.setItemInHand(hand, rest)
    $DevicesPouchItem.playCollectSound(player, pouch)
    event.cancel()
})
