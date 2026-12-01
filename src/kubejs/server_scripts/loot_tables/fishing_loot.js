LootJS.lootTables(event => {
    const NEPTUNIUM_GEAR = [
        "aquaculture:neptunium_axe",
        "aquaculture:neptunium_pickaxe",
        "aquaculture:neptunium_shovel",
        "aquaculture:neptunium_hoe",
        "aquaculture:neptunium_sword",
        "aquaculture:neptunium_helmet",
        "aquaculture:neptunium_chestplate",
        "aquaculture:neptunium_leggings",
        "aquaculture:neptunium_boots",
        "aquaculture:neptunium_fillet_knife",
        "aquaculture:neptunium_bow",
    ]

    const ENDREM_EYES = [
        "endrem:fishing_eye",
        "endrem:undead_eye",
        "endrem:magical_eye",
        "endrem:lost_eye",
        "endrem:guardian_eye",
        "endrem:exotic_eye",
        "endrem:cryptic_eye",
    ]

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
            pool.addEntry(LootEntry.tag("simplyswords:swords", true).withWeight(10))
            pool.addEntry(LootEntry.tag("simplybows:uniques", true).withWeight(1))
            pool.addEntry(LootEntry.tag("milf:artifacts", true).withWeight(1))
            global.milfOrbs.forEach(id => pool.addEntry(LootEntry.of(id, [1, 6]).withWeight(50)))
            ENDREM_EYES.forEach(id => pool.addEntry(LootEntry.of(id).withWeight(25)))
            NEPTUNIUM_GEAR.forEach(id => pool.addEntry(LootEntry.of(id).withWeight(10)))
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
            pool.addEntry(LootEntry.tag("milf:artifacts", true).withWeight(4))
            global.milfOrbs.forEach(id => pool.addEntry(LootEntry.of(id, [1, 6]).withWeight(60)))
            ENDREM_EYES.forEach(id => pool.addEntry(LootEntry.of(id).withWeight(35)))
            NEPTUNIUM_GEAR.forEach(id => pool.addEntry(LootEntry.of(id).withWeight(20)))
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
            pool.addEntry(LootEntry.tag("milf:artifacts", true).withWeight(12))
            global.milfOrbs.forEach(id => pool.addEntry(LootEntry.of(id, [1, 6]).withWeight(60)))
            ENDREM_EYES.forEach(id => pool.addEntry(LootEntry.of(id).withWeight(50)))
            NEPTUNIUM_GEAR.forEach(id => pool.addEntry(LootEntry.of(id).withWeight(35)))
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