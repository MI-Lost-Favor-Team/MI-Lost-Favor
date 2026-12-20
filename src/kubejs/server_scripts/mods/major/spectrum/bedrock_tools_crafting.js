// TODO: Remove after ytech nuke
// I don't think this is the best solution, but I haven't come up with anything better 🤤
// Please pray for the soon nuke of ytech
ItemEvents.crafted(event => {
    const inv = event.inventory
    if (!inv) return
    for (let i = 0; i < inv.getContainerSize(); i++) {
        let stack = inv.getItem(i)
        if (stack.isEmpty() || !stack.hasTag("spectrum:bedrock_equipment")) continue
        if (stack.isDamageableItem() || stack.hasCraftingRemainingItem()) continue
        stack.grow(1)
    }
})
