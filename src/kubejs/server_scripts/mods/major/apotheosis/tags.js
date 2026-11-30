ServerEvents.tags('item', event => {
    event.add("apotheosis:gems", "apotheosis:gem")
    event.add("apotheosis:tomes", [
        'apothic_enchanting:other_tome', 
        'apothic_enchanting:fishing_tome', 
        'apothic_enchanting:pickaxe_tome', 
        'apothic_enchanting:bow_tome', 
        'apothic_enchanting:weapon_tome', 
        'apothic_enchanting:boots_tome', 
        'apothic_enchanting:leggings_tome', 
        'apothic_enchanting:chestplate_tome', 
        'apothic_enchanting:helmet_tome'
    ])
})

ServerEvents.tags('enchantment', event => {
    const craftOnly = [
        'apothic_enchanting:knowledge_of_the_ages',
        'apothic_spawners:capturing'
    ]
    event.remove('minecraft:non_treasure', craftOnly)
    event.remove('minecraft:in_enchanting_table', craftOnly)
    event.remove('enchantmentdisabler:non_treasure_enabled_in_table', craftOnly)
})
