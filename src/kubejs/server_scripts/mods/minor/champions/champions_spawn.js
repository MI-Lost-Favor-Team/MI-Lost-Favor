const CHAMPION_MAX_TIER = { HAVEN: 3, FRONTIER: 4, ASCENT: 5, SUMMIT: 5, PINNACLE: 5 }
const CHAMPION_SPAWN_TYPES = ["NATURAL", "STRUCTURE", "PATROL"]
let championBlacklist = null

const isChampionBlacklisted = (id) => {
    if (!championBlacklist) {
        championBlacklist = []
        let key = $TagKey.create($Registries.ENTITY_TYPE, $ResourceLocation.parse("milf:champions_blacklist"))
        $BuiltInRegistries.ENTITY_TYPE.getTag(key).ifPresent(set => set.forEach(holder => championBlacklist.push(String(holder.unwrapKey().get().location()))))
    }
    return championBlacklist.includes(id)
}

global.milfChampions.onSpawn = (champion, tier) => {
    let entity = champion.entity()
    let spawnType = entity.getSpawnType()
    if (!spawnType || !CHAMPION_SPAWN_TYPES.includes(String(spawnType.name()))) return false
    if (!entity.isMonster() || isChampionBlacklisted(String(entity.getEncodeId()))) return false

    let player = entity.getLevel()["getNearestPlayer(net.minecraft.world.entity.Entity,double)"](entity, 128)
    if (!player || tier.level() > CHAMPION_MAX_TIER[String($ApothWorldTier.getTier(player).name())]) return false

    let forgeData = entity.getNbt().getCompound("NeoForgeData")
    return !forgeData.contains("apoth.boss") && !forgeData.contains("apoth.miniboss")
}
