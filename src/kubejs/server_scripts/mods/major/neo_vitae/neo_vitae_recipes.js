function vitaeAraVitaeRecipe(event, args) {
    let recipe = {
        type: "neovitae:ara_vitae_recipe",
        input: args.input,
        output: Object.assign({}, args.output[0], { count: args.output[1] || 1 }),
        bloodNeeded: args.bloodNeeded || 1000,
        minTier: args.minTier || 0,
        craftSpeed: args.craftSpeed || 5,
        drainSpeed: args.drainSpeed || 5
    }
    if (args.removeRecipe) { event.remove({ output: args.output[0].id }) }
    if (args.removeRecipeType) { event.remove({ output: args.output[0].id, type: args.removeRecipeType }) }
    if (args.id) {
        event.remove({ id: args.id })
        event.custom(recipe).id(args.id)
    } else {
        event.custom(recipe)
    }
}

ServerEvents.recipes(event => {
    alterationRecipe(event, {
        input: 'apothic_enchanting:apothic_enchanting_table',
        result: 'neovitae:ara_vitae',
        removeRecipe: true
    });

    vitaeAraVitaeRecipe(event, {
        input: { item: "apothic_enchanting:apothic_enchanting_table" },
        output: [{ id: "neovitae:ara_vitae" }, 1],
        bloodNeeded: 2000,
        craftSpeed: 10,
        drainSpeed: 10,
        id: "neovitae:ara_vitae/ara_vitae"
    })

    const vitaeReplacements = {
        "minecraft:gold_ingot": "malum:hallowed_gold_ingot",
        "c:ingots/gold": "malum:hallowed_gold_ingot",
        "minecraft:iron_ingot": "malum:soul_stained_steel_ingot",
        "c:ingots/iron": "malum:soul_stained_steel_ingot",
        "c:ingots/gold": "malum:hallowed_gold_ingot",
        "minecraft:copper_ingot": "spectrum:stratine_fragments",
        "c:ingots/copper": "spectrum:stratine_fragments",
        "minecraft:diamond": "eidolon_repraised:shadow_gem",
        "c:gems/diamond": "eidolon_repraised:shadow_gem",
        "c:gems/diamond": "eidolon_repraised:shadow_gem",
        "minecraft:iron_boots": "malum:soul_stained_steel_boots",
        "minecraft:iron_chestplate": "malum:soul_stained_steel_chestplate",
        "minecraft:iron_leggings": "malum:soul_stained_steel_leggings",
        "minecraft:iron_helmet": "malum:soul_stained_steel_helmet",
        "minecraft:iron_axe": "malum:soul_stained_steel_axe",
        "minecraft:iron_sword": "malum:soul_stained_steel_sword",
        "minecraft:iron_pickaxe": "malum:soul_stained_steel_pickaxe",
        "minecraft:iron_shovel": "malum:soul_stained_steel_shovel",
        "minecraft:iron_hoe": "malum:crude_scythe",
        "minecraft:redstone": "malum:hex_ash",
        "c:dusts/redstone": "malum:hex_ash",
        "minecraft:redstone_block": "malum:block_of_hex_ash",
        "c:storage_blocks/redstone": "malum:block_of_hex_ash",
        "c:obsidians": "spectrum:neolith",
        "minecraft:obsidian": "spectrum:neolith",
        "minecraft:iron_block": "malum:block_of_soul_stained_steel",
        "c:storage_blocks/iron": "malum:block_of_soul_stained_steel",
        "minecraft:gold_block": "malum:block_of_hallowed_gold",
        "c:storage_blocks/gold": "malum:block_of_hallowed_gold",
        // "": "",
    }

    const vitaeInputKeys = ["input", "inputs", "ingredient", "ingredients", "key", "catalysts", "catalyst", "addedinput", "baseinput", "transformInput"]

    function patchVitaeIngredients(node) {
        if (Array.isArray(node)) {
            return node.map(patchVitaeIngredients).some(Boolean)
        }
        if (!node || typeof node !== "object") return false

        let changed = false
        const replacement = vitaeReplacements[node.item] || vitaeReplacements[node.tag]
        if (replacement) {
            delete node.tag
            node.item = replacement
            changed = true
        }

        Object.values(node).forEach(child => {
            if (patchVitaeIngredients(child)) changed = true
        })
        return changed
    }

    const vitaeMiDustMetals = [
        "iron", "gold", "copper", "antimony", "iridium", "lead",
        "nickel", "platinum", "tin", "titanium", "tungsten", "uranium"
    ]

    const vitaeOutputKeys = ["output", "outputs", "guaranteed_outputs", "chance_outputs"]

    function patchVitaeDustOutputs(node) {
        if (Array.isArray(node)) {
            return node.map(patchVitaeDustOutputs).some(Boolean)
        }
        if (!node || typeof node !== "object") return false

        let changed = false
        vitaeMiDustMetals.forEach(metal => {
            if (node.id == `neovitae:${metal}_dust`) {
                node.id = `modern_industrialization:${metal}_dust`
                changed = true
            }
        })

        Object.values(node).forEach(child => {
            if (patchVitaeDustOutputs(child)) changed = true
        })
        return changed
    }

    event.forEachRecipe({ or: [{ mod: "neovitae" }, { mod: "animusnv" }] }, recipe => {
        const json = JSON.parse(recipe.json)
        let changed = false
        vitaeInputKeys.forEach(key => {
            if (patchVitaeIngredients(json[key])) changed = true
        })
        vitaeOutputKeys.forEach(key => {
            if (patchVitaeDustOutputs(json[key])) changed = true
        })
        if (changed) {
            event.remove({ id: recipe.getId() })
            event.custom(json).id(recipe.getId())
        }
    })
})

