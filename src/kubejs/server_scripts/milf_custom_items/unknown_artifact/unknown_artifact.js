const ARTIFACT_TIERS = {
    common: [
        "artifacts:golden_hook",
        "artifacts:cowboy_hat",
        "artifacts:villager_hat",
        "artifacts:novelty_drinking_hat",
        "artifacts:plastic_drinking_hat",
        "artifacts:superstitious_hat",
        "artifacts:umbrella",
        "artifacts:everlasting_beef",
        "artifacts:eternal_steak",
        "artifacts:onion_ring",
        "artifacts:whoopee_cushion",
        "artifacts:snowshoes",
        "artifacts:steadfast_spikes",
        "artifacts:rooted_boots",
        "artifacts:antidote_vessel",
        "artifacts:aqua_dashers",
        "artifacts:flippers",
        "artifacts:strider_shoes",
        "artifacts:kitty_slippers",

        "relics:chef_hat",
        "relics:rider_flute",
        "relics:springy_boot",
        "relics:cut_glass_boot",
        "relics:leafy_mantle",

        "enigmaticlegacyplus:void_stone",
        "enigmaticlegacyplus:golem_heart",
        "enigmaticlegacyplus:ocean_stone",
        "enigmaticlegacyplus:forgotten_ice",
    ],
    epic: [
        "artifacts:universal_attractor",
        "artifacts:cloud_in_a_bottle",

        "artifacts:anglers_hat",
        "artifacts:pickaxe_heater",
        "artifacts:charm_of_sinking",
        "artifacts:pocket_piston",
        "artifacts:chorus_totem",
        "artifacts:warp_drive",
        "artifacts:power_glove",
        "artifacts:fire_gauntlet",
        "artifacts:flame_pendant",
        "artifacts:thorn_pendant",
        "artifacts:shock_pendant",
        "artifacts:panic_necklace",
        "artifacts:cross_necklace",
        "artifacts:charm_of_shrinking",
        "artifacts:helium_flamingo",
        "artifacts:scarf_of_invisibility",
        "artifacts:withered_bracelet",
        "artifacts:obsidian_skull",
        "artifacts:bunny_hoppers",
        "artifacts:lucky_scarf",

        "relics:chorus_staff",
        "relics:shield_of_retaliation",
        "relics:reflective_necklace",
        "relics:sphere_of_self_sacrifice",
        "relics:jellyfish_necklace",
        "relics:roller_skate",
        "relics:piglin_mask",

        "enigmaticlegacyplus:revival_leaf",
        "enigmaticlegacyplus:blazing_core",
        "enigmaticlegacyplus:lost_engine",
        "enigmaticlegacyplus:angel_blessing",
        "enigmaticlegacyplus:eye_of_nebula",
        "enigmaticlegacyplus:forger_gem",
    ],
    mythic: [
        "enigmaticlegacyplus:void_pearl",
        "enigmaticlegacyplus:spellcore",
        "enigmaticlegacyplus:enigmatic_eye",
        "enigmaticlegacyplus:the_necklace",
        "enigmaticlegacyplus:hell_blade_charm",
        "enigmaticlegacyplus:enchanted_ichor_bottle",
        "enigmaticlegacyplus:void_tome",
        "enigmaticlegacyplus:enchanted_astral_fruit",

        "artifacts:crystal_heart",
        "artifacts:snorkel",
        "artifacts:night_vision_goggles",
        "artifacts:digging_claws",
        "artifacts:feral_claws",
        "artifacts:vampiric_glove",
        "artifacts:running_shoes",

        "relics:ring_of_the_seven_deadly_sins",
        "relics:experience_disperser",
        "relics:midnight_mantle",
        "relics:clot_of_time",
        "relics:ghostly_mantle",
        "relics:glitchy_mantle",
        "relics:hunting_belt",
        "relics:kinetic_belt",
        "relics:astral_satchel",

        "reliquified_ars_nouveau:architects_staff",
        "reliquified_ars_nouveau:archmage_glove",
        "reliquified_ars_nouveau:ballistarian_bracer",
        "reliquified_ars_nouveau:cloak_of_concealment",
        "reliquified_ars_nouveau:emblem_of_assault",
        "reliquified_ars_nouveau:emblem_of_defense",
        "reliquified_ars_nouveau:emblem_of_devotion",
        "reliquified_ars_nouveau:flaming_bracer",
        "reliquified_ars_nouveau:horn_of_the_wild_hunter",
        "reliquified_ars_nouveau:illusionists_mantle",
        "reliquified_ars_nouveau:mana_ring",
        "reliquified_ars_nouveau:quantum_bubble",
        "reliquified_ars_nouveau:ring_of_last_will",
        "reliquified_ars_nouveau:ring_of_thrift",
        "reliquified_ars_nouveau:spiked_cloak",
        "reliquified_ars_nouveau:staff_of_the_spectral_walker",
        "reliquified_ars_nouveau:whirling_broom",
        "reliquified_ars_nouveau:whirlisprig_petals",
        "reliquified_ars_nouveau:wing_of_the_wild_stalker",
    ],
    meowthic: [
        "placeablemaxwell:maxwell",
        "placeablemaxwell:mars",
        "placeablemaxwell:valenok",
        "placeablemaxwell:vasilisa",
        "placeablemaxwell:poomba",
    ]
}

const ARTIFACT_TIER_WEIGHTS = { common: 60, epic: 30, mythic: 10 }

function randomArtifact() {
    let roll = Math.random() * 100
    for (let tier in ARTIFACT_TIER_WEIGHTS) {
        roll -= ARTIFACT_TIER_WEIGHTS[tier]
        if (roll < 0) return mobGearPick(mobGearTagItems(`#milf:artifacts/${tier}`))
    }
}

LootJS.lootTables(event => {
    Object.keys(ARTIFACT_TIER_WEIGHTS).forEach(tier => {
        event.create(`milf:artifacts/${tier}`).createPool(pool => {
            pool.addEntry(LootEntry.tag(`milf:artifacts/${tier}`, true))
        })
    })
    event.create("milf:artifacts").createPool(pool => {
        Object.keys(ARTIFACT_TIER_WEIGHTS).forEach(tier => {
            pool.addEntry(LootEntry.reference(`milf:artifacts/${tier}`).withWeight(ARTIFACT_TIER_WEIGHTS[tier]))
        })
    })
})

function getArtifactTier(relic) {
    let tier = Object.keys(ARTIFACT_TIERS).find(name => ARTIFACT_TIERS[name].indexOf(relic) != -1)
    if (!tier) console.warn(`no tier for ${relic}, using common!!!!!!!!`)
    return tier || "common"
}

function toUnknownArtifact(stack) {
    let relic = String(stack.id)
    let tier = getArtifactTier(relic)

    let artifact = $UnknownArtifacts.create(relic, tier)
    artifact.set($DataComponents.ITEM_NAME, Text.translate(`item.milf.unknown_artifact.${tier}`))
    return artifact
}

AStages.addRestrictionForLoot("always_hidden/loot/unknown_artifact", "always_hidden")
    .applyEverywhere()
    .restrictTags(["milf:artifacts"])
    .replacer(stack => toUnknownArtifact(stack))

AStages.addRestrictionForLoot("always_hidden/loot/unknown_artifact_extra", "always_hidden")
    .applyEverywhere()
    .restrictItems(Object.keys(ARTIFACT_TIERS).reduce((all, tier) => all.concat(ARTIFACT_TIERS[tier]), []).filter(id => id.startsWith("enigmaticlegacyplus:")))
    .replacer(stack => toUnknownArtifact(stack))
