ServerEvents.recipes(event => {

    const tiers = {
        common: [
            ["apotheosis:mysterious_scrap_metal", 2],
            ["enchanted:attuned_stone", 1],
            ["cognition:cognitive_flux", 2],
            ["spectrum:vegetal", 8]
        ],
        epic: [
            ["milf:artifact_dust", 1],
            ["apotheosis:luminous_crystal_shard", 3],
            ["thaumaturge:ingot_thaumium", 2]
        ],
        mythic: [
            ["milf:artifact_dust", 2],
            ["apotheosis:arcane_sands", 3],
            ["modern_industrialization:oblivion_alloy_ingot", 2]
        ]
    }

    const relics = {
        "placeablemaxwell:maxwell": [
            ["minecraft:cod", 16],
            ["minecraft:salmon", 8],
            ["aquaculture:catfish", 1],
            ["minecraft:string", 2]
        ],
        "placeablemaxwell:mars": [
            ["minecraft:salmon", 12],
            ["minecraft:tropical_fish", 8],
            ["minecraft:pufferfish", 1],
            ["minecraft:string", 2]
        ],
        "placeablemaxwell:valenok": [
            ["minecraft:cod", 24],
            ["aquaculture:goldfish", 4],
            ["minecraft:string", 2]
        ],
        "placeablemaxwell:vasilisa": [
            ["minecraft:tropical_fish", 12],
            ["aquaculture:pink_salmon", 8],
            ["minecraft:string", 2]
        ],
        "placeablemaxwell:poomba": [
            ["#minecraft:fishes", 32],
            ["minecraft:cake", 1],
            ["minecraft:string", 2]
        ],

        "enigmaticlegacyplus:golem_heart": [
            ["minecraft:iron_block", 2],
            ["minecraft:poppy", 4],
            ["minecraft:carved_pumpkin", 1]
        ],
        "enigmaticlegacyplus:ocean_stone": [
            ["minecraft:nautilus_shell", 1],
            ["minecraft:prismarine_crystals", 8],
        ],
        "enigmaticlegacyplus:forgotten_ice": [
            ["minecraft:powder_snow_bucket", 1],
            ["minecraft:snowball", 16],
            ["minecraft:blue_ice", 8],
        ],
        "enigmaticlegacyplus:revival_leaf": [
            ["malum:earthen_spirit", 16],
            ["minecraft:golden_apple", 2],
            ["#minecraft:saplings", 16],
            ["minecraft:glistering_melon_slice", 8],
        ],
        "enigmaticlegacyplus:blazing_core": [
            ["minecraft:blaze_rod", 8],
            ["minecraft:magma_cream", 8],
            ["minecraft:fire_charge", 4]
        ],
        "enigmaticlegacyplus:void_stone": [
            ["minecraft:sculk", 8],
            ["minecraft:ender_eye", 1],
            ["minecraft:obsidian", 8],
        ],
        "enigmaticlegacyplus:enigmatic_eye": [
            ["minecraft:spyglass", 1],
            ["minecraft:ender_eye", 8],
            ["minecraft:spider_eye", 8],
        ],

        "enigmaticlegacyplus:lost_engine": [
            ["modern_industrialization:large_motor", 2],
            ["modern_industrialization:analog_circuit", 4],
            ["minecraft:piston", 4],
            ["minecraft:redstone_block", 8],
        ],
        "enigmaticlegacyplus:angel_blessing": [
            ["malum:aerial_spirit", 16],
            ["minecraft:feather", 32],
            ["minecraft:phantom_membrane", 8],
            ["minecraft:ghast_tear", 4]
        ],
        "enigmaticlegacyplus:eye_of_nebula": [
            ["malum:arcane_spirit", 16],
            ["ars_nouveau:source_gem", 16],
            ["minecraft:chorus_fruit", 16],
            ["minecraft:ender_eye", 4]
        ],
        "enigmaticlegacyplus:forger_gem": [
            ["minecraft:anvil", 2],
            ["minecraft:iron_block", 4],
            ["minecraft:netherite_scrap", 2],
            ["minecraft:lava_bucket", 1]
        ],
        "enigmaticlegacyplus:void_pearl": [
            ["modern_industrialization:oblivion_alloy_ingot", 2],
            ["malum:eldritch_spirit", 16],
            ["minecraft:ender_pearl", 16],
            ["minecraft:crying_obsidian", 8],
            ["minecraft:echo_shard", 4],
        ],
        "enigmaticlegacyplus:hell_blade_charm": [
            ["enigmaticlegacyplus:infernal_cinder", 8],
            ["neovitae:hellforged_parts", 4],
            ["minecraft:blaze_powder", 16],
            ["minecraft:wither_skeleton_skull", 1]
        ],
        "enigmaticlegacyplus:the_necklace": [
            ["thaumaturge:salis_mundus", 1],
            ["thaumaturge:warded_glass", 4],
            ["minecraft:experience_bottle", 32],
            ["minecraft:gold_block", 4],
        ],

        "enigmaticlegacyplus:spellcore": [
            ["enigmaticlegacyplus:spellstone_debris", 16],
            ["minecraft:amethyst_shard", 16],
            ["minecraft:diamond", 4],
            ["spectrum:bismuth_crystal", 2],
            ["minecraft:nether_star", 1]
        ],
        "enigmaticlegacyplus:enchanted_ichor_bottle": [
            ["enigmaticlegacyplus:ichor_droplet", 16],
            ["minecraft:honey_bottle", 8],
            ["malum:sacred_spirit", 16],
            ["minecraft:enchanted_golden_apple", 1],
            ["apotheosis:godforged_pearl", 2]
        ],
        "enigmaticlegacyplus:enchanted_astral_fruit": [
            ["minecraft:chorus_fruit", 32],
            ["enigmaticlegacyplus:astral_dust", 32],
            ["minecraft:shulker_shell", 4],
            ["spectrum:star_fragment", 2],
            ["apotheosis:godforged_pearl", 2]
        ],
        "enigmaticlegacyplus:void_tome": [
            ["minecraft:book", 8],
            ["minecraft:crying_obsidian", 16],
            ["minecraft:echo_shard", 8],
            ["eidolon_edoni:stimulating_incense", 2],
            ["malum:fused_consciousness", 1]
        ]
    }

    const toInputs = steps => steps.map(step => ({
        ingredient: step[0].startsWith("#") ? { tag: step[0].substring(1) } : { item: step[0] },
        count: step[1]
    }))

    Object.keys(tiers).forEach(tier => {
        event.custom({ type: "milf:artifact_identification", tier: tier, inputs: toInputs(tiers[tier]) })
            .id(`milf:artifact_identification/${tier}`)

        let sphere = neoComponents("milf:unknown_artifact", {
            "minecraft:item_name": JSON.stringify({ translate: `item.milf.unknown_artifact.${tier}` })
        })

        milfAnvilRecipe(event, {
            inputItems: [[sphere]],
            outputItems: [[{ id: "milf:artifact_dust" }]]
        })

        miMachineRecipe(event, {
            energy: 2, time: 100, machine: "modern_industrialization:macerator",
            inputItems: [[sphere]],
            outputItems: [[{ id: "milf:artifact_dust" }, 1], [{ id: "milf:artifact_dust" }, 1, 0.15]],
            compatOff: true
        })
    })

    Object.keys(relics).forEach(relic => {
        event.custom({ type: "milf:artifact_identification", relic: relic, inputs: toInputs(relics[relic]) })
            .id(`milf:artifact_identification/relic/${relic.replace(":", "/")}`)
    })

})
