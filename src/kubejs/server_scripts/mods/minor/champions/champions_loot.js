const CHAMPION_ARTIFACT_CHANCE = { 4: 0.05, 5: 0.15 }

NativeEvents.onEvent($LivingDropsEvent, event => {
    let entity = event.getEntity()
    let champion = $ChampionsApi.get().getChampion(entity).orElse(null)
    let killer = entity.getLastHurtByMob()
    if (!champion || !killer || !killer.isPlayer() || killer instanceof $FakePlayer) return

    let chance = CHAMPION_ARTIFACT_CHANCE[champion.tier().level()] || 0
    if (Math.random() >= chance || !mobGearHasStage(killer, "relics_everywhere")) return

    let artifacts = mobGearTagItems("#milf:artifacts")
    if (artifacts.length) entity.spawnAtLocation(toUnknownArtifact(Item.of(mobGearPick(artifacts))))
})
