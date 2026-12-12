let vitaeOreTags = {
    citrine: {
        ores: ["spectrum:citrine_ore", "spectrum:deepslate_citrine_ore", "spectrum:blackslag_citrine_ore"],
        gem: "spectrum:citrine_shard"
    },
    topaz: {
        ores: ["spectrum:topaz_ore", "spectrum:deepslate_topaz_ore", "spectrum:blackslag_topaz_ore"],
        gem: "spectrum:topaz_shard"
    },
    onyx: {
        ores: ["spectrum:onyx_ore", "spectrum:deepslate_onyx_ore", "spectrum:blackslag_onyx_ore"],
        gem: "spectrum:onyx_shard"
    },
    moonstone: {
        ores: ["spectrum:moonstone_ore", "spectrum:deepslate_moonstone_ore", "spectrum:blackslag_moonstone_ore"],
        gem: "spectrum:moonstone_shard"
    },
    shimmerstone: {
        ores: ["spectrum:shimmerstone_ore", "spectrum:deepslate_shimmerstone_ore", "spectrum:blackslag_shimmerstone_ore"],
        gem: "spectrum:shimmerstone_gem"
    },
    stratine: {
        ores: ["spectrum:stratine_ore"],
        gem: "spectrum:stratine_gem"
    },
    paltaeria: {
        ores: ["spectrum:paltaeria_ore"],
        gem: "spectrum:paltaeria_gem"
    },
    azurite: {
        ores: ["spectrum:azurite_ore", "spectrum:deepslate_azurite_ore", "spectrum:blackslag_azurite_ore"],
        raw: "spectrum:raw_azurite"
    },
    malachite: {
        ores: ["spectrum:malachite_ore", "spectrum:deepslate_malachite_ore", "spectrum:blackslag_malachite_ore"],
        raw: "spectrum:raw_malachite"
    },
    soulstone: {
        ores: ["malum:soulstone_ore", "malum:deepslate_soulstone_ore"],
        raw: "malum:raw_soulstone"
    },
    brilliance: {
        ores: ["malum:brilliant_stone", "malum:brilliant_deepslate"],
        raw: "malum:raw_brilliance"
    },
    blazing_quartz: {
        ores: ["malum:blazing_quartz_ore"],
        gem: "malum:blazing_quartz"
    },
    cthonic_gold: {
        ores: ["malum:cthonic_gold_ore"],
        raw: "malum:cthonic_gold_fragment"
    },
    etherium: {
        ores: ["enigmaticlegacyplus:etherium_ore"],
        raw: "enigmaticlegacyplus:raw_etherium",
        ingot: "enigmaticlegacyplus:etherium_ingot"
    },
    enderitium: {
        ores: ["legendary_monsters:enderitium_ore"],
        gem: "legendary_monsters:enderitium_gem"
    }
}

ServerEvents.tags('item', event => {
    Object.entries(vitaeOreTags).forEach(([name, data]) => {
        event.add(`c:ores/${name}`, data.ores)
        if (data.raw) event.add(`c:raw_materials/${name}`, data.raw)
        if (data.gem) event.add(`c:gems/${name}`, data.gem)
        if (data.ingot) event.add(`c:ingots/${name}`, data.ingot)
    })
})

ServerEvents.tags('block', event => {
    Object.entries(vitaeOreTags).forEach(([name, data]) => {
        event.add(`c:ores/${name}`, data.ores)
    })
})
