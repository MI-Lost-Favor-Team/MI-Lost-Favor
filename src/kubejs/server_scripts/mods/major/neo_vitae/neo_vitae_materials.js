let vitaeMaterialsConfigPath = "config/neovitae/materials.json"

let vitaeExternalDustMaterials = [
    "iron", "gold", "copper", "antimony", "bauxite", "diamond",
    "emerald", "iridium", "lapis", "lead", "lignite_coal", "monazite",
    "nickel", "platinum", "quartz", "salt", "tin", "titanium",
    "tungsten", "uranium", "coal"
]

let vitaeRecipeOnlyMaterials = [
    {
        name: "coal",
        stages: ["dust"],
        ore_tag: "c:ores/coal",
        dust_yield_from_ore: 6,
        extra_input_items: ["minecraft:coal"]
    }
]

let vitaeCuttingFluids = "neovitae:athanor_tool/cutting_fluids"
let vitaeResonator = "neovitae:athanor_tool/resonator"

function vitaeMaterialItemId(mat, stage) {
    let overrides = mat.id_overrides || {}
    return "neovitae:" + (overrides[stage] || `${mat.name}_${stage}`)
}

function vitaeHasExternalDust(mat) {
    return vitaeExternalDustMaterials.indexOf(mat.name) != -1
}

function vitaeMaterialDustId(mat) {
    if (vitaeHasExternalDust(mat)) return `modern_industrialization:${mat.name}_dust`
    if ((mat.stages || []).indexOf("dust") != -1) return vitaeMaterialItemId(mat, "dust")
    return null
}

function vitaeIngredient(source) {
    return source.startsWith("#") ? { tag: source.substring(1) } : { item: source }
}

function vitaeItemPath(id) {
    return id.indexOf(":") != -1 ? id.substring(id.indexOf(":") + 1) : id
}

function vitaeAthanorRecipe(path, input, tool, outputId, outputCount, chanceId, chance, spiritusBoost) {
    let recipe = {
        type: "neovitae:athanor",
        inputs: [input],
        tool: { tag: tool },
        guaranteed_outputs: [{ count: outputCount, id: outputId }],
        chance_outputs: chanceId ? [{ chance: chance, item: { count: 1, id: chanceId } }] : []
    }
    if (spiritusBoost) recipe.spiritus_boost = true
    return { id: `neovitae:athanor/${path}`, json: recipe }
}

function vitaeAlchemyRecipe(path, inputs, outputId, outputCount, syphon, ticks, tier) {
    return {
        id: `neovitae:alchemytable/${path}`,
        json: {
            type: "neovitae:alchemytable",
            input: inputs,
            output: { count: outputCount, id: outputId },
            syphon: syphon,
            ticks: ticks,
            upgradeLevel: tier
        }
    }
}

function vitaeBuildMaterialRecipes(mat) {
    let name = mat.name
    let stages = mat.stages || []
    let has = stage => stages.indexOf(stage) != -1
    let fragment = has("fragment") ? vitaeMaterialItemId(mat, "fragment") : null
    let gravel = has("gravel") ? vitaeMaterialItemId(mat, "gravel") : null
    let dust = vitaeMaterialDustId(mat)

    let result = { smelting: [], athanor: [], alchemy: [], removed: [] }

    if (mat.smelt_to && has("dust") && !vitaeHasExternalDust(mat)) {
        let dustInput = vitaeMaterialItemId(mat, "dust")
        result.smelting.push({
            id: `neovitae:materials/smelting_${name}_dust`, type: "minecraft:smelting",
            input: dustInput, output: mat.smelt_to, xp: mat.smelt_xp || 0, time: 200
        })
        result.smelting.push({
            id: `neovitae:materials/blasting_${name}_dust`, type: "minecraft:blasting",
            input: dustInput, output: mat.smelt_to, xp: mat.smelt_xp || 0, time: 100
        })
    }

    let athanor = (path, input, tool, outputId, count, chanceId, chance, boost) => {
        result.athanor.push(vitaeAthanorRecipe(path, input, tool, outputId, count, chanceId, chance, boost))
    }

    if (fragment && mat.raw_tag) {
        athanor(`cutting_fluids/fragments_from_raw_${name}`, { tag: mat.raw_tag }, vitaeCuttingFluids, fragment, 3, null, 0, true)
    }
    if (fragment && mat.ore_tag) {
        athanor(`cutting_fluids/fragments_from_ore_${name}`, { tag: mat.ore_tag }, vitaeCuttingFluids, fragment, 5, null, 0, true)
    }
    if (fragment) {
        (mat.extra_ore_items || []).forEach(item => {
            athanor(`cutting_fluids/fragments_from_${vitaeItemPath(item)}_${name}`, { item: item }, vitaeCuttingFluids, fragment, 5, null, 0, true)
        });
        (mat.extra_raw_items || []).forEach(item => {
            athanor(`cutting_fluids/fragments_from_${vitaeItemPath(item)}_${name}`, { item: item }, vitaeCuttingFluids, fragment, 3, null, 0, true)
        })
    }
    if (fragment && gravel) {
        athanor(`resonator/gravels_${name}`, { tag: `c:fragments/${name}` }, vitaeResonator, gravel, 1, "neovitae:corrupted_tiny_dust", 0.5, false)
    }
    if (gravel && dust) {
        athanor(`cutting_fluids/dusts_from_gravel_${name}`, { tag: `c:ore_gravels/${name}` }, vitaeCuttingFluids, dust, 1, null, 0, false)
    }
    if (mat.ingot_tag) {
        result.removed.push(`neovitae:athanor/cutting_fluids/dusts_from_ingot_${name}`)
    }
    if (!fragment && dust) {
        if (mat.ore_tag) {
            athanor(`cutting_fluids/dusts_from_ore_${name}`, { tag: mat.ore_tag }, vitaeCuttingFluids, dust, mat.dust_yield_from_ore || 3, null, 0, false)
        }
        if (mat.raw_tag) {
            athanor(`cutting_fluids/dusts_from_raw_${name}`, { tag: mat.raw_tag }, vitaeCuttingFluids, dust, 1, dust, 0.33, false)
        }
        (mat.extra_input_items || []).forEach(item => {
            athanor(`cutting_fluids/dusts_from_${vitaeItemPath(item)}_${name}`, { item: item }, vitaeCuttingFluids, dust, 1, null, 0, false)
        })
    }

    if (dust && mat.ore_tag) {
        result.alchemy.push(vitaeAlchemyRecipe(`dust_${name}`,
            [{ tag: mat.ore_tag }, { tag: vitaeCuttingFluids }], dust, 2, 400, 200, 1))
    }
    if (gravel && fragment) {
        result.alchemy.push(vitaeAlchemyRecipe(`corrupted_${name}`,
            [{ tag: `c:fragments/${name}` }, { item: "neovitae:corrupted_dust" }], gravel, 2, 200, 50, 3))
    }

    return result
}

function vitaeLoadMaterials() {
    let materials = JSON.parse(String(JsonIO.readString(vitaeMaterialsConfigPath)))
    let seen = {}
    return materials.filter(mat => {
        if (!mat.name || !mat.stages || mat.stages.length == 0 || seen[mat.name]) return false
        seen[mat.name] = true
        return true
    })
}

ServerEvents.recipes(event => {
    let materials
    try {
        materials = vitaeLoadMaterials().concat(vitaeRecipeOnlyMaterials)
    } catch (e) {
        console.error(`[neo_vitae_materials] Could not read ${vitaeMaterialsConfigPath}, Neovitae's generated recipes are left untouched: ${e}`)
        return
    }

    materials.forEach(mat => {
        let recipes = vitaeBuildMaterialRecipes(mat)

        event.remove({ id: `neovitae:materials/smelting_${mat.name}_dust` })
        event.remove({ id: `neovitae:materials/blasting_${mat.name}_dust` })
        recipes.athanor.concat(recipes.alchemy).forEach(entry => event.remove({ id: entry.id }))
        recipes.removed.forEach(id => event.remove({ id: id }))

        recipes.smelting.forEach(entry => {
            if (!Item.exists(entry.output)) return
            event.custom({
                type: entry.type,
                category: "misc",
                ingredient: { item: entry.input },
                result: { count: 1, id: entry.output },
                experience: entry.xp,
                cookingtime: entry.time
            }).id(entry.id)

            if (entry.type == "minecraft:smelting") {
                miMachineRecipe(event, {
                    energy: 2, time: 200, machine: "modern_industrialization:mi_furnace",
                    inputItems: [[{ item: entry.input }, 1]],
                    outputItems: [[{ item: entry.output }, 1]]
                })
            }
        })

        recipes.athanor.forEach(entry => {
            patchVitaeIngredients(entry.json.inputs)
            event.custom(entry.json).id(entry.id)
        })

        recipes.alchemy.forEach(entry => {
            patchVitaeIngredients(entry.json.input)
            event.custom(entry.json).id(entry.id)
        })
    })
})

ServerEvents.tags('item', event => {
    let materials
    try {
        materials = vitaeLoadMaterials()
    } catch (e) {
        console.error(`[neo_vitae_materials] Could not read ${vitaeMaterialsConfigPath}, material tags are left untouched: ${e}`)
        return
    }

    let stagePrefixes = { fragment: "fragments", dust: "dusts" }

    materials.forEach(mat => {
        Object.keys(stagePrefixes).forEach(stage => {
            if (mat.stages.indexOf(stage) == -1) return
            let prefix = stagePrefixes[stage]
            let names = [mat.name].concat((mat.alias_tags || {})[stage] || [])
            names.forEach(name => event.add(`c:${prefix}`, `#c:${prefix}/${name}`))
        })

        if (mat.stages.indexOf("gravel") == -1) return
        let names = [mat.name].concat((mat.alias_tags || {}).gravel || [])
        names.forEach(name => {
            event.remove(`c:gravels/${name}`, vitaeMaterialItemId(mat, "gravel"))
            event.add(`c:ore_gravels/${name}`, vitaeMaterialItemId(mat, "gravel"))
            event.add("c:ore_gravels", `#c:ore_gravels/${name}`)
        })
    })
})
