ServerEvents.tags('item', event => {
    
    event.add("embers:reservoir_expansion", [
        'embers:caminite_ring', 
        'embers:caminite_gauge', 
        'embers:caminite_valve',
    ])

    event.removeAllTagsFrom("embers:dawnstone_nugget")

    event.removeAllTagsFrom("embers:dawnstone_plate")

    event.add("c:plates/dawnstone", "modern_industrialization:dawnstone_plate")

    event.add("c:ingots/dawnstone", "modern_industrialization:dawnstone_ingot")

    event.add("c:ingots/pure_malachite", "spectrum:pure_malachite")
    event.add("c:ingots/pure_azurite", "spectrum:pure_azurite")
    event.add("c:ingots/pure_bloodstone", "spectrum:pure_bloodstone")
    event.add("c:nuggets/pure_malachite", "modern_industrialization:pure_malachite_nugget")
    event.add("c:nuggets/pure_azurite", "modern_industrialization:pure_azurite_nugget")
    event.add("c:nuggets/pure_bloodstone", "modern_industrialization:pure_bloodstone_nugget")

    event.add("c:ingots/malignant_pewter", "malum:malignant_pewter_ingot")
    event.add("c:ingots/hallowed_gold", "malum:hallowed_gold_ingot")
    event.add("c:ingots/soul_stained_steel", "malum:soul_stained_steel_ingot")
    event.add("c:nuggets/malignant_pewter", "malum:malignant_pewter_nugget")
    event.add("c:nuggets/hallowed_gold", "malum:hallowed_gold_nugget")
    event.add("c:nuggets/soul_stained_steel", "malum:soul_stained_steel_nugget")

    event.add("embers:aspectus", "embers:intelligent_apparatus")
    event.add("embers:aspectus", "embers:codebreaking_slate")
    event.add("embers:aspectus", [
        "milf:soul_aspectus",
        "milf:arcane_aspectus",
        "milf:occult_aspectus",
        "milf:prismatic_aspectus",
        "milf:oblivion_aspectus",
    ])


    event.add("embers:augmentables/tools", "#simplyswords:swords")

})

ServerEvents.tags('block', event => {

    event.add("embers:reservoir_cap", "embers:reservoir")

    event.add("minecraft:mineable/pickaxe", "embers:dynamic_crystal_seed")


})


ServerEvents.generateData("after_mods", event => {

    event.json("embers:metal-seed-blacklist", {
        metals: [
            "netherite",
            "plutonium",
            "uranium_235",
            "uranium_238",
            "he_uranium",
            "le_uranium",
            "he_mox",
            "le_mox",
            "iridium",
            "superconductor",
            "tungsten",
            "titanium",
            "neptunium",
            "annealed_copper",
            "antimony",
            "battery_alloy",
            "beryllium",
            "bronze",
            "chromium",
            "constantan",
            "cupronickel",
            "electrum",
            "invar",
            "kanthal",
            "silicon",
            "stainless_steel",
            "steel"
        ]
    })

})
