LootJS.lootTables(event => {
    event
        .create("milf:archaeology/magic")
        .createPool(pool => {
            pool.addEntry(LootEntry.of("malum:raw_brilliance").withWeight(80))
            pool.addEntry(LootEntry.of("malum:cthonic_gold").withWeight(80))
            pool.addEntry(LootEntry.of("malum:blazing_quartz").withWeight(80))
            pool.addEntry(LootEntry.of("malum:cthonic_gold_fragment").withWeight(100))
            pool.addEntry(LootEntry.of("malum:tainted_rock").withWeight(100))
            pool.addEntry(LootEntry.of("malum:twisted_rock").withWeight(100))
            pool.addEntry(LootEntry.of("eidolon_repraised:soul_shard").withWeight(60))
            pool.addEntry(LootEntry.of("spectrum:shimmerstone_gem").withWeight(100))
            pool.addEntry(LootEntry.of("spectrum:onyx_powder").withWeight(50))
            pool.addEntry(LootEntry.of("minecraft:ghast_tear").withWeight(50))
        })

    event
        .create("milf:archaeology/magic_smoldering")
        .createPool(pool => {
            pool.addEntry(LootEntry.of("malum:blazing_quartz").withWeight(40))
            pool.addEntry(LootEntry.of("minecraft:ghast_tear").withWeight(15))
            pool.addEntry(LootEntry.of("spectrum:shimmerstone_gem").withWeight(15))
            pool.addEntry(LootEntry.of("malum:raw_brilliance").withWeight(5))
            pool.addEntry(LootEntry.of("malum:tainted_rock").withWeight(12))
            pool.addEntry(LootEntry.of("malum:twisted_rock").withWeight(13))
        })

    event
        .create("milf:archaeology/magic_chthonic")
        .createPool(pool => {
            pool.addEntry(LootEntry.of("malum:cthonic_gold").withWeight(35))
            pool.addEntry(LootEntry.of("malum:cthonic_gold_fragment").withWeight(20))
            pool.addEntry(LootEntry.of("spectrum:onyx_powder").withWeight(15))
            pool.addEntry(LootEntry.of("malum:blazing_quartz").withWeight(5))
            pool.addEntry(LootEntry.of("malum:tainted_rock").withWeight(12))
            pool.addEntry(LootEntry.of("malum:twisted_rock").withWeight(13))
        })

    event
        .create("milf:archaeology/magic_brilliant")
        .createPool(pool => {
            pool.addEntry(LootEntry.of("malum:raw_brilliance").withWeight(40))
            pool.addEntry(LootEntry.of("eidolon_repraised:soul_shard").withWeight(20))
            pool.addEntry(LootEntry.of("spectrum:shimmerstone_gem").withWeight(10))
            pool.addEntry(LootEntry.of("malum:cthonic_gold").withWeight(5))
            pool.addEntry(LootEntry.of("malum:tainted_rock").withWeight(12))
            pool.addEntry(LootEntry.of("malum:twisted_rock").withWeight(13))
        })

    event
        .create("milf:archaeology/magic_vitreous")
        .createPool(pool => {
            pool.addEntry(LootEntry.of("thaumaturge:amber").withWeight(40))
            pool.addEntry(LootEntry.of("thaumaturge:nugget_quicksilver").withWeight(20))
            pool.addEntry(LootEntry.of("thaumaturge:nugget_quartz").withWeight(15))
            pool.addEntry(LootEntry.of("thaumaturge:stone_porous").withWeight(25))
        })

    event
        .create("milf:archaeology/magic_tidal")
        .createPool(pool => {
            pool.addEntry(LootEntry.of("spectrum:raw_azurite").withWeight(40))
            pool.addEntry(LootEntry.of("spectrum:raw_malachite").withWeight(20))
            pool.addEntry(LootEntry.of("spectrum:shimmerstone_gem").withWeight(15))
            pool.addEntry(LootEntry.of("minecraft:prismarine_crystals").withWeight(20))
            pool.addEntry(LootEntry.of("minecraft:nautilus_shell").withWeight(5))
        })



})