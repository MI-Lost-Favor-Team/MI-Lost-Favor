ServerEvents.tags('item', event => {
    event.add("milf:runes", global.milfRunes)

    event.add("milf:ritual_knives", ["enchanted:arthana", "milf:ritual_knife"])
    event.add("minecraft:swords", "milf:ritual_knife")
    event.add("milf:crimson_veil_exits", "risus:guilty_apple")

    event.add("milf:sweet_berries", ["minecraft:sweet_berries"])
    event.add("milf:claws", ["friendsandfoes:crab_claw", "starcatcher:lava_crab_claw", "cataclysm:chitin_claw"])

    event.add("milf:knives", [

        //"ytech:bronze_knife", "ytech:lead_knife",  "ytech:flint_knife", 

        "farmersdelight:iron_knife", "farmersdelight:golden_knife", 
            "farmersdelight:diamond_knife", "farmersdelight:netherite_knife",

        "eidolon_edoni:silver_knife", "eidolon_edoni:all_rounder", "eidolon_repraised:athame",

        "malum:soul_stained_steel_knife", "malum:sundering_anchor",

        "dungeonsdelight:flint_cleaver", "dungeonsdelight:iron_cleaver",
            "dungeonsdelight:diamond_cleaver", "dungeonsdelight:golden_cleaver", 
            "dungeonsdelight:netherite_cleaver"

    ])

    event.add("milf:sticks", ['milf:twig', '#c:rods/wooden', '#c:wood_sticks',  "immersiveengineering:stick_treated"])

    event.add("milf:ropes", ['#c:ropes', 'ytech:grass_twine',])

    event.add("milf:eccentrictome_books", [
        "animusnv:guide_book",
        "eidolon_repraised:codex",
        "embers:ancient_codex",
        "embersquesting:quest_book",
        "enigmaticlegacyplus:the_acknowledgment",
        "fdbosses:qliphothic_codex",
        "gaze:encyclopedia_unveiled",
        "hexerei:book_of_shadows",
        "malum:encyclopedia_arcana",
        "malum:encyclopedia_esoterica",
        "modopedia:book",
        "neovitae:guide_book",
        "risus:researchers_notes",
        "spectrum:guidebook",
        "starcatcher:starcatcher_guide",
        "tempad:knowledge_projector",
        "yet_another_industrialization:guidebook"
    ])

    event.add("c:hammers", ['milf:stone_hammer',])

    global.oresWithSamples.forEach(entry => {
        event.add(`milf:t${entry.oreTier}_raw_materaials`, entry.oreData.raw)
    })

    const hammers = [
        'grimoireofgaia:minotaur_hammer',  
        'immersiveengineering:hammer', 
        'ytech:bronze_hammer', 
        'modern_industrialization:iron_hammer', 
        'ytech:lead_hammer', 
        'hexerei:warhammer', 
        'modern_industrialization:steel_hammer'
        ]
    hammers.forEach(hammer =>{
        event.add('milf:hammers', hammer)
    })

    event.add("c:crushed_ores/copper", "milf:crushed_copper")
    event.add("c:crushed_ores/iron", "milf:crushed_iron")
    event.add("c:crushed_ores/lead", "milf:crushed_lead")
    event.add("c:crushed_ores/tin", "milf:crushed_tin")
    event.add("c:crushed_ores/gold", "milf:crushed_gold")

    event.add("c:crushed_ores", [
        "milf:crushed_copper", 
        "milf:crushed_iron", 
        "milf:crushed_lead", 
        "milf:crushed_tin", 
        "milf:crushed_gold"
    ])


    event.add("milf:chisels", "#c:files")


    event.add("more_sounds:equipment", "#milf:hammers")
    event.add("more_sounds:equipment", "#milf:chisels")
    event.add("more_sounds:equipment", "#milf:knives")

    event.add("milf:artifacts", ['#artifacts:artifacts', '#relics:relic', '#relics:relics'])
    Object.keys(ARTIFACT_TIER_WEIGHTS).forEach(tier => {
        event.add(`milf:artifacts/${tier}`, ARTIFACT_TIERS[tier].filter(id => !id.startsWith("enigmaticlegacyplus:")))
    })

    Object.keys(relicLootItemSets).forEach(name => {
        if (relicLootItemSets[name].length > 1) event.add(`milf:loot/relics/${name}`, relicLootItemSets[name])
    })

    event.add('milf:press_molds', [
        'immersiveengineering:mold_plate',
        'immersiveengineering:mold_gear',
        'immersiveengineering:mold_rod',
        'immersiveengineering:mold_bullet_casing',
        'immersiveengineering:mold_packing_4',
        "immersiveengineering:mold_packing_9",
        "immersiveengineering:mold_unpacking",
        "milf:hemispherical_press_mold"
    ])

    event.add('milf:accumulators', [
        'immersiveengineering:capacitor_mv', 
        'immersiveengineering:capacitor_lv', 
        'immersiveengineering:capacitor_hv'
    ])

    event.add('milf:metal_fences', [
        'immersiveposts:fence_uranium',
        'immersiveposts:fence_iron',
        'immersiveposts:fence_gold',
        'immersiveposts:fence_copper',
        'immersiveposts:fence_lead',
        'immersiveposts:fence_silver',
        'immersiveposts:fence_nickel',
        'immersiveposts:fence_constantan',
        'immersiveposts:fence_electrum'
    ])

    //#region tags for emi++ grouping in EMI

    const chiselMaterials = [
        'andesite', 'black_concrete', 'blue_concrete', 'bricks', 'brown_concrete',
        'coal_block', 'cobblestone', 'cyan_concrete', 'deepslate', 'diorite',
        'dirt', 'emerald_block', 'end_stone', 'glass', 'glowstone', 'gold_block',
        'granite', 'gray_concrete', 'green_concrete', 'ice', 'iron_block',
        'lapis_block', 'light_blue_concrete', 'light_gray_concrete', 'lime_concrete',
        'magenta_concrete', 'nether_brick', 'orange_concrete', 'pink_concrete',
        'prismarine', 'purple_concrete', 'purpur', 'quartz', 'red_concrete',
        'red_sandstone', 'redstone_block', 'sandstone', 'stone',
        'white_concrete', 'yellow_concrete',
    ]

    

    const chippedTagNames = {
        'nether_brick': 'nether_bricks',
        'purpur':       'purpur_block',
        'quartz':       'quartz_block',
    }

    chiselMaterials.forEach(material => {
        event.add(`milf:chisel_${material}`, [
            new RegExp(`^rechiseled:${material}(?!.*(?:stairs?|slab))[a-z_]*$`),
            `#chipped:${chippedTagNames[material] || material}`,
            `#chisel:${material}`,
        ])
    })
    //#endregion

})

ServerEvents.tags('block', event => {

    event.add("minecraft:mineable/hoe", [
        "milf:everburning_roots",
        "milf:everburning_roots_vine_block",
        "milf:everburning_roots_heart",
        "milf:everburning_roots_veins",
        "milf:everburning_roots_vine",
    ])

    event.add("minecraft:mineable/pickaxe", [
        "milf:clay_crucible",

        "milf:clay_mold_axe",
        "milf:clay_mold_hammer",
        "milf:clay_mold_hoe",
        "milf:clay_mold_pickaxe",
        "milf:clay_mold_sword",
        "milf:clay_mold_shovel",
        "milf:clay_plate",

        "milf:clay_mold_base",
        "milf:clay_mold_ingot",
        "milf:clay_mold_rod",
        "milf:clay_mold_anvil_full",

        "milf:stone_anvil",
        "milf:bronze_anvil",
        "milf:stone_basin",
        "milf:stone_pole",
        "milf:pot_bellows",

        "milf:kiln",

    ])

    event.add("minecraft:mineable/shovel", [
        "milf:unfired_clay_crucible",

        "milf:unfired_clay_mold_axe",
        "milf:unfired_clay_mold_hammer",
        "milf:unfired_clay_mold_hoe",
        "milf:unfired_clay_mold_pickaxe",
        "milf:unfired_clay_mold_sword",
        "milf:unfired_clay_mold_shovel",
        "milf:unfired_clay_plate",

        "milf:unfired_clay_mold_base",
        "milf:unfired_clay_mold_ingot",
        "milf:unfired_clay_mold_rod",
        "milf:unfired_clay_mold_anvil_full",
        "milf:unfired_clay_mold_anvil_half",

        "milf:unfired_bloomery_base",
        "milf:unfired_kiln",
        "milf:pottery_clay",
        "milf:fire_clay",
    ])


})

ServerEvents.tags("mob_effect", event => {
    event.add("milf:mob_effects", /.*/)
})
