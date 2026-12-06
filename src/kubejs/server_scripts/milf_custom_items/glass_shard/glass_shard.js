EntityEvents.death("minecraft:player", event => {
    let player = event.entity
    let sinceShard = player.tickCount - player.persistentData.getInt("milf_glass_shard_eaten_at")

    if (sinceShard >= 0 && sinceShard <= 320) player.unlockAdvancement("milf:unhealthy_lifestyle")
})
