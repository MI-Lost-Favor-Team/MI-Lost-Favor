const pvjHollowLogWoods = ["oak", "birch", "spruce", "jungle", "acacia", "dark_oak", "mangrove", "cherry"]

LootJS.lootTables(event => {
    event.modifyLootTables("projectvibrantjourneys:blocks/twigs")
        .replaceItem(ItemFilter.item("projectvibrantjourneys:twigs", false), "milf:twig", true)
    event.modifyLootTables("projectvibrantjourneys:blocks/birch_twigs")
        .replaceItem(ItemFilter.item("projectvibrantjourneys:birch_twigs", false), "milf:twig", true)

    event.getLootTable("projectvibrantjourneys:blocks/short_grass").createPool(pool => {
        pool.addEntry(LootEntry.of("ytech:grass_fibers"))
        pool.when(c => c.matchMainHand("#ytech:sharp_flints").randomChance(0.75))
    })

    pvjHollowLogWoods.forEach(wood => {
        let blockId = `projectvibrantjourneys:${wood}_hollow_log`
        event.getLootTable(`projectvibrantjourneys:blocks/${wood}_hollow_log`).modifyPool(1, pool => {
            pool.when(c => c.matchCustomCondition({
                condition: "minecraft:block_state_property",
                block: blockId,
                properties: { mossy: "true" }
            }))
        })
    })
})
