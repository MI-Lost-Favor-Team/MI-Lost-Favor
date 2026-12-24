milfDisableRecipesById([
    "abyssal_decor:deepbronze_ingot_temp_recipe",
    "abyssal_decor:seabrass_ore_smelting",
    "abyssal_decor:raw_seabrass_smelt",
    "abyssal_decor:seabrass_ingot_recipe",
    "abyssal_decor:marble_recipe",
    "abyssal_decor:seabrass_ore_block_recipe"
])

ServerEvents.recipes(event => {
    event.stonecutting("abyssal_decor:raw_marble", "minecraft:calcite").id("milf:abyssal_decor/raw_marble_stonecutting")
})