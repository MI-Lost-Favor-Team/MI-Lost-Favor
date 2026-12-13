ServerEvents.recipes(event => {


    global.oresWithSamples.filter(entry => entry.oreTier <= 3).forEach(entry  => {

        let rawOre = entry.oreData.displayItem

        embersAlchemyRecipe(event, {
            inputItems: [
                [{ item: rawOre }],
                [{ item: rawOre }],
                [{ item: rawOre }],
                [{ item: rawOre }],
                [{ item: rawOre }],
                [{ item: rawOre }],
            ],

            aspects: [
                [{ item: "embers:copper_aspectus" }],
                [{ item: "embers:lead_aspectus" }],
                [{ item: "embers:dawnstone_aspectus" }],
                [{ item: "embers:iron_aspectus" }],
                [{ item: "embers:silver_aspectus" }],
                [{ item: "embers:intelligent_apparatus" }],
            ],

            outputItems: [
                [{
                    id: "milf:stone_nose",
                    count: 1,
                    components: { "milf:deposit_id": `milf:${entry.depositName || entry.itemName}` }
                }],
            ],

            tablet: { item: "milf:stone_nose" },

        })

    })

    yTechShaped(event, {
        pattern: [
            "@ S",
            " P ",
            "K #"
        ],
        key: {
            S: { tag: "c:saws" },
            K: { tag: "milf:knives" },
            P: { item: "milf:pet_rock" },
            "#": { tag: "c:files" },
            "@": { tag: "milf:hammers" }
        },
        outputItems: [[{ id: "milf:stone_nose" }, 1]],
        compatOff: true
    })

    yTechShaped(event, {
        pattern: [
            "pCp",
            "CNC",
            "pCp"
        ],
        key: {
            C: { item: "minecraft:cobbled_deepslate" },
            N: { item: "milf:stone_nose" },
            p: { item: "ytech:pebble" },

        },
        outputItems: [[{ id: "milf:noseamination" }, 1]]
    })

})