const ytechCuttableGrass = ["minecraft:short_grass", "projectvibrantjourneys:short_grass"]

ytechCuttableGrass.forEach(grassId => {
    BlockEvents.broken(grassId, event => {
        const player = event.player
        if (!player) return
        const tool = player.mainHandItem
        if (tool.id != 'ytech:sharp_flint') return
        tool.hurtAndBreak(1, player, 'mainhand')
    })
})
