global.milfChampions = { onSpawn: null }

$ChampionEvents.SPAWN.register(new $ChampionSpawnCallback({
    onSpawn: (champion, tier) => {
        let onSpawn = global.milfChampions.onSpawn
        return onSpawn && !onSpawn(champion, tier) ? $EventResult.interruptFalse() : $EventResult.pass()
    }
}))

$NeoForge.EVENT_BUS.addListener($EventPriority.LOWEST, true, $EntityJoinLevelEvent, event => {
    if (!event.isCanceled() || event.getLevel().isClientSide()) return
    let entity = event.getEntity()
    if (entity instanceof $LivingEntity) $ChampionAttachmentHolder.get().remove(entity)
})
