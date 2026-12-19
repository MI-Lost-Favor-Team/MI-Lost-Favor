ServerEvents.recipes(event => {

    const tiers = {
        common: [
            ["apotheosis:mysterious_scrap_metal", 2],
            ["enchanted:attuned_stone", 1],
            ["cognition:cognitive_flux", 2],
            ["spectrum:vegetal", 8]
        ],
        epic: [
            ["apotheosis:arcane_sands", 2],
            ["thaumaturge:ingot_thaumium", 4],
            ["modern_industrialization:oblivion_alloy_ingot", 2],
            ["spectrum:bismuth_crystal", 1],
            ["minecraft:echo_shard", 2],
        ],
        mythic: [
            ["apotheosis:godforged_pearl", 2],
            ["neovitae:hellforged_parts", 4],
            ["malum:fused_consciousness", 1]
        ]
    }

    const relics = {
        // Example
        // "relics:ring_of_the_seven_deadly_sins": [
        //     ["minecraft:prismarine_crystals", 6],
        //     ["#minecraft:fishes", 4],
        //     ["minecraft:glow_ink_sac", 2]
        // ]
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
        ]
    }

    const toInputs = steps => steps.map(step => ({
        ingredient: step[0].startsWith("#") ? { tag: step[0].substring(1) } : { item: step[0] },
        count: step[1]
    }))

    Object.keys(tiers).forEach(tier => {
        event.custom({ type: "milfcore:artifact_identification", tier: tier, inputs: toInputs(tiers[tier]) })
            .id(`milf:artifact_identification/${tier}`)
    })

    Object.keys(relics).forEach(relic => {
        event.custom({ type: "milfcore:artifact_identification", relic: relic, inputs: toInputs(relics[relic]) })
            .id(`milf:artifact_identification/relic/${relic.replace(":", "/")}`)
    })

})
