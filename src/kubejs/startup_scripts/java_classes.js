//priority: 1001

let $ChampionEvents = Java.loadClass("top.theillusivec4.champions.api.event.ChampionEvents")
let $ChampionSpawnCallback = Java.loadClass("top.theillusivec4.champions.api.event.ChampionEvents$SpawnCallback")
let $ChampionAttachmentHolder = Java.loadClass("top.theillusivec4.champions.platform.ChampionAttachmentProvider$Holder")
let $EventResult = Java.loadClass("dev.architectury.event.EventResult")
let $NeoForge = Java.loadClass("net.neoforged.neoforge.common.NeoForge")
let $EventPriority = Java.loadClass("net.neoforged.bus.api.EventPriority")
let $EntityJoinLevelEvent = Java.loadClass("net.neoforged.neoforge.event.entity.EntityJoinLevelEvent")
let $LivingEntity = Java.loadClass("net.minecraft.world.entity.LivingEntity")
