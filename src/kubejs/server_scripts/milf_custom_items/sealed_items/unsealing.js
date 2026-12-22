ServerEvents.recipes(event => {
    const unsealing = (name, target, item, levels) => event.custom({
        type: "milf:unsealing",
        target: target,
        cost: { ingredient: { item: item }, count: 3 },
        levels: levels
    }).id(`milf:unsealing/${name}`)

    const salvaging = (rarity, material) => event.custom({
        type: "apotheosis:salvaging",
        input: {
            type: "neoforge:components",
            items: "milf:sealed_gear",
            components: { "apotheosis:rarity": `apotheosis:${rarity}` },
            strict: false
        },
        outputs: [{ min_count: 1, max_count: 2, stack: { id: material, count: 1 } }]
    }).id(`milf:salvaging/sealed_gear/${rarity}`)

    unsealing("epic", "apotheosis:epic", "apotheosis:luminous_crystal_shard", 0)
    unsealing("mythic", "apotheosis:mythic", "apotheosis:arcane_sands", 0)
    unsealing("faded_tome", "milf:faded_tome", "minecraft:lapis_lazuli", 5)

    salvaging("epic", "apotheosis:arcane_sands")
    salvaging("mythic", "apotheosis:godforged_pearl")
})

ServerEvents.tags("block", event => {
    event.add("milf:restores_faded_tomes", [
        "apothic_enchanting:apothic_enchanting_table",
        "apothic_enchanting:raven_enchanting_table"
    ])
})
