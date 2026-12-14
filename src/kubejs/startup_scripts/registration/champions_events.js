let $ChampionEvents = Java.loadClass("top.theillusivec4.champions.api.event.ChampionEvents")
let $ChampionSpawnCallback = Java.loadClass("top.theillusivec4.champions.api.event.ChampionEvents$SpawnCallback")
let $EventResult = Java.loadClass("dev.architectury.event.EventResult")

global.milfChampions = { onSpawn: null }

$ChampionEvents.SPAWN.register(new $ChampionSpawnCallback({
    onSpawn: (champion, tier) => {
        let onSpawn = global.milfChampions.onSpawn
        return onSpawn && !onSpawn(champion, tier) ? $EventResult.interruptFalse() : $EventResult.pass()
    }
}))
