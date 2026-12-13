const grassSeedTables = [
    "minecraft:blocks/fern",
    "minecraft:blocks/large_fern",
    "darkerdepths:blocks/dry_sprouts",
    "darkerdepths:blocks/mossy_sprouts",
    "projectvibrantjourneys:blocks/short_grass",
    "projectvibrantjourneys:blocks/watergrass"
]

LootJS.lootTables(event => {
    grassSeedTables.forEach(tableId => {
        event.modifyLootTables(tableId).removeItem(ItemFilter.item("minecraft:wheat_seeds", false))
    })
})
