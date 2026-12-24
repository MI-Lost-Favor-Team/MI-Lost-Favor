LootJS.modifiers(event => {
    event.addTableModifier(LootType.FISHING).modifyLoot(ARTIFACT_TIERS.meowthic, stack => toUnknownArtifact(stack))
})

LootJS.lootTables(event => {
    event
        .create("milf:gameplay/fishing/treasure_uncommon")
        .createPool(pool => {
            pool.addEntry(LootEntry.reference("minecraft:gameplay/fishing/treasure").withWeight(1100))
            pool.addEntry(LootEntry.of("enigmaticlegacyplus:earth_heart_fragment").withWeight(60))
            pool.addEntry(LootEntry.of("milf:recall_concoction").withWeight(30))
            pool.addEntry(LootEntry.of("milf:grecall_concoction_t1").withWeight(10))
            pool.addEntry(LootEntry.of("bountiful:bountyboard").withWeight(50))
            pool.addEntry(LootEntry.of("bountiful:decree").withWeight(50))
            pool.addEntry(LootEntry.of("supplementaries:antique_ink").withWeight(25))
            global.milfOrbs.forEach(id => pool.addEntry(LootEntry.of(id, [1, 2]).withWeight(15)))
        })

    event
        .create("milf:gameplay/fishing/treasure_rare")
        .createPool(pool => {
            pool.addEntry(LootEntry.reference("minecraft:gameplay/fishing/treasure").withWeight(1100))
            pool.addEntry(LootEntry.of("enigmaticlegacyplus:earth_heart_fragment").withWeight(100))
            pool.addEntry(LootEntry.of("aquaculture:neptunium_ingot").withWeight(20))
            pool.addEntry(LootEntry.of("milf:recall_concoction").withWeight(30))
            pool.addEntry(LootEntry.of("milf:grecall_concoction_t1").withWeight(20))
            pool.addEntry(LootEntry.of("bountiful:bountyboard").withWeight(50))
            pool.addEntry(LootEntry.of("bountiful:decree").withWeight(50))
            pool.addEntry(LootEntry.of("supplementaries:antique_ink").withWeight(25))
            pool.addEntry(LootEntry.of("enigmaticlegacyplus:mending_mixture").withWeight(15))
            pool.addEntry(LootEntry.of("enigmaticlegacyplus:earth_heart").withWeight(10))
            global.milfOrbs.forEach(id => pool.addEntry(LootEntry.of(id, [1, 6]).withWeight(50)))
            ARTIFACT_TIERS.meowthic.forEach(cat => pool.addEntry(LootEntry.of(cat).withWeight(3)))
            pool.addEntry(LootEntry.tag("milf:fishing/endrem_eyes", true).withWeight(25))
            pool.addEntry(LootEntry.tag("milf:fishing/neptunium_gear", true).withWeight(10))
        })

    event
        .create("milf:gameplay/fishing/treasure_epic")
        .createPool(pool => {
            pool.addEntry(LootEntry.reference("minecraft:gameplay/fishing/treasure").withWeight(500))
            pool.addEntry(LootEntry.of("enigmaticlegacyplus:earth_heart_fragment").withWeight(100))
            pool.addEntry(LootEntry.of("aquaculture:neptunium_ingot").withWeight(40))
            pool.addEntry(LootEntry.of("milf:recall_concoction").withWeight(30))
            pool.addEntry(LootEntry.of("milf:grecall_concoction_t1").withWeight(30))
            pool.addEntry(LootEntry.of("bountiful:bountyboard").withWeight(20))
            pool.addEntry(LootEntry.of("bountiful:decree").withWeight(30))
            pool.addEntry(LootEntry.of("supplementaries:antique_ink").withWeight(15))
            pool.addEntry(LootEntry.of("enigmaticlegacyplus:mending_mixture").withWeight(25))
            pool.addEntry(LootEntry.of("enigmaticlegacyplus:earth_heart").withWeight(20))
            pool.addEntry(LootEntry.tag("simplyswords:swords", true).withWeight(20))
            pool.addEntry(LootEntry.tag("simplybows:uniques", true).withWeight(4))
            pool.addEntry(LootEntry.reference("milf:artifacts").withWeight(352))
            ARTIFACT_TIERS.meowthic.forEach(cat => pool.addEntry(LootEntry.of(cat).withWeight(3)))
            global.milfOrbs.forEach(id => pool.addEntry(LootEntry.of(id, [1, 6]).withWeight(60)))
            pool.addEntry(LootEntry.tag("milf:fishing/endrem_eyes", true).withWeight(35))
            pool.addEntry(LootEntry.tag("milf:fishing/neptunium_gear", true).withWeight(20))
        })

    event
        .create("milf:gameplay/fishing/treasure_legendary")
        .createPool(pool => {
            pool.addEntry(LootEntry.of("enigmaticlegacyplus:earth_heart_fragment").withWeight(60))
            pool.addEntry(LootEntry.of("aquaculture:neptunium_ingot").withWeight(60))
            pool.addEntry(LootEntry.of("milf:grecall_concoction_t1").withWeight(30))
            pool.addEntry(LootEntry.of("enigmaticlegacyplus:mending_mixture").withWeight(40))
            pool.addEntry(LootEntry.of("enigmaticlegacyplus:earth_heart").withWeight(40))
            pool.addEntry(LootEntry.tag("simplyswords:swords", true).withWeight(40))
            pool.addEntry(LootEntry.tag("simplybows:uniques", true).withWeight(12))
            pool.addEntry(LootEntry.reference("milf:artifacts").withWeight(1056))
            global.milfOrbs.forEach(id => pool.addEntry(LootEntry.of(id, [1, 6]).withWeight(60)))
            pool.addEntry(LootEntry.tag("milf:fishing/endrem_eyes", true).withWeight(50))
            pool.addEntry(LootEntry.tag("milf:fishing/neptunium_gear", true).withWeight(35))
        })



    const referenceList = [
        "aquaculture:gameplay/fishing/fish",
        "aquaculture:gameplay/fishing/junk",
        "aquaculture:gameplay/fishing/neptunium",
        "aquaculture:gameplay/fishing/lava/fish",
        "aquaculture:gameplay/fishing/lava/fishing",
        "aquaculture:gameplay/fishing/lava/junk",
        "aquaculture:gameplay/fishing/lava/treasure",
        "aquaculture:gameplay/fishing/neptunium",
        "aquaculture:gameplay/fishing/nether/fish",
        "aquaculture:gameplay/fishing/nether/fishing",
        "aquaculture:gameplay/fishing/nether/junk",
        "aquaculture:gameplay/fishing/nether/treasure",
    ]
    referenceList.forEach(reference => {
        event.getLootTable("minecraft:gameplay/fishing").removeReference(reference)
    })

})