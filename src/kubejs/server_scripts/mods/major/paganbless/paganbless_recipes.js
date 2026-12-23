ServerEvents.recipes(event => {
    event.remove({
        output: [
            "paganbless:imbuing_cauldron",
            "paganbless:herb_pouch",
        ]
    })

    event.remove({ id: "paganbless:athame" })
    event.custom({
        type: "paganbless:runic_ritual",
        result: { 
            id: "milf:ritual_knife", 
            count: 1, 
            components: { "milf:knife_form": "athame" }
        },
        runeBlock: { id: "paganbless:rune_slab_diamond" }
    }).id("paganbless:athame")

    miMachineRecipe(event, {
        energy: 4, time: 100, machine: "modern_industrialization:mixer",
        inputItems: [
            [{ item: "paganbless:essence_of_the_forest" }, 2],
            [{ item: "paganbless:cinnabar" }, 2],
            [{ tag: "milf:basic_gemstone_shards" }],
            [{ tag: "milf:dried_herbs" }, 2],
        ],
        inputFluids: [
            [{ fluid: "minecraft:water" }, 500]
        ],
        outputItems: [
            [{ item: "paganbless:runic_charge" }]
        ]
    })
})