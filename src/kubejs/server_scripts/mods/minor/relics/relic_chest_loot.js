let relicLootChance = 0.02

let relicLootTableWords = {
    village: 'village|pillage',
    nether: 'nether|infern|hell|chasm|lava|magma|m[eo]lt|fire|flame|blaze|ember|pyre',
    end: 'end|stronghold',
    mine: 'mine',
    bastion: 'bastion|piglin',
    arcane: 'esoteric|enigmatic|mysterious|obscur|crypt|occult|secret|arcan|mag|sorcer|wizard|enchantment|witch|spell|necroman|divinat|charm|alchem|arch|ars',
}

let relicLootBiomes = {
    ocean: [/^[\w]+:.*(ocean|sea|marine|pelagic|beach|shore|coast|strand|sandbank|river|stream|creek|brook|water|tributary)[\w_\/]*$/],
    forest: [/^[\w]+:.*(forest|wood|timberland|silva|wildwood|garden|grove)[\w_\/]*$/],
    jungle: [/^[\w]+:.*(jungle|rainforest|tropic|wildwood|thicket|boscage|humid|bamboo)[\w_\/]*$/],
    cave: [/^[\w]+:.*(cave|cavern|grotto|hollow|den|chamber|crypt|subterranean)[\w_\/]*$/],
    mountain: [/^[\w]+:.*(mountain|peak|summit|ridge|alp|highland|hill|cliff|height)[\w_\/]*$/],
    swamp: [/^[\w]+:.*(swamp|marsh|bog|fen|wetland|quagmire|morass|slough|bayou|mud)[\w_\/]*$/],
    plains: [/^[\w]+:.*(plain|fiel|prairie|steppe|meadow|flat|grass|bush)[\w_\/]*$/],
    savanna: [/^[\w]+:.*(savanna|steppe|prairie)[\w_\/]*$/],
    desert: [/^[\w]+:.*(desert|badlands|outback)[\w_\/]*$/],
    deep_dark: [/^[\w]+:.*(sculk|warden)[\w_\/]*$/, 'minecraft:deep_dark'],
    frozen: [/^[\w]+:.*(fro[sz]|ic[ey]|glac|cold|snow)[\w_\/]*$/],
    taiga: [/^[\w]+:.*(taiga|pine)[\w_\/]*$/],
    arcane: [/^[\w]+:.*(archwood|flashing|cascading|flourishing|blazing|esoteric|enigmatic|mysterious|obscur|crypt|occult|secret|arcan|mag|sorcer|wizard|enchantment|witch|spell|necroman|divinat|charm|alchem|ars)[\w_\/]*$/],
}

let relicLootItemSets = {
    end: [
        'relics:astral_satchel', 'relics:chorus_staff', 'relics:clot_of_time', 'relics:glitchy_mantle',
        'relics:kinetic_belt', 'relics:midnight_mantle', 'artifacts:charm_of_shrinking', 'artifacts:chorus_totem',
        'artifacts:warp_drive'
    ],
    village: [
        'relics:chef_hat', 'relics:hunting_belt', 'relics:rider_flute', 'artifacts:cowboy_hat',
        'artifacts:cross_necklace', 'artifacts:everlasting_beef', 'artifacts:kitty_slippers',
        'artifacts:novelty_drinking_hat', 'artifacts:onion_ring', 'artifacts:plastic_drinking_hat',
        'artifacts:pocket_piston', 'artifacts:running_shoes', 'artifacts:umbrella', 'artifacts:villager_hat',
        'artifacts:whoopee_cushion'
    ],
    ocean: [
        'relics:cut_glass_boot', 'relics:jellyfish_necklace', 'artifacts:anglers_hat', 'artifacts:aqua_dashers',
        'artifacts:charm_of_sinking', 'artifacts:flippers', 'artifacts:golden_hook', 'artifacts:helium_flamingo',
        'artifacts:snorkel'
    ],
    any: [
        'relics:experience_disperser'
    ],
    nether: [
        'relics:ghostly_mantle', 'relics:reflective_necklace', 'relics:ring_of_the_seven_deadly_sins',
        'relics:shield_of_retaliation', 'relics:sphere_of_self_sacrifice', 'artifacts:feral_claws',
        'artifacts:fire_gauntlet', 'artifacts:flame_pendant', 'artifacts:obsidian_skull', 'artifacts:pickaxe_heater',
        'artifacts:strider_shoes', 'artifacts:withered_bracelet'
    ],
    forest: [
        'relics:leafy_mantle', 'artifacts:bunny_hoppers'
    ],
    jungle: [
        'relics:leafy_mantle', 'artifacts:antidote_vessel', 'artifacts:thorn_pendant'
    ],
    bastion: [
        'relics:piglin_mask'
    ],
    cave: [
        'relics:rider_flute', 'artifacts:crystal_heart', 'artifacts:digging_claws', 'artifacts:lucky_scarf',
        'artifacts:night_vision_goggles', 'artifacts:panic_necklace', 'artifacts:pickaxe_heater',
        'artifacts:power_glove', 'artifacts:scarf_of_invisibility', 'artifacts:steadfast_spikes',
        'artifacts:superstitious_hat', 'artifacts:universal_attractor'
    ],
    overworld: [
        'relics:roller_skate', 'artifacts:rooted_boots'
    ],
    mountain: [
        'relics:springy_boot', 'artifacts:cloud_in_a_bottle', 'artifacts:shock_pendant',
        'artifacts:steadfast_spikes'
    ],
    swamp: [
        'artifacts:antidote_vessel', 'artifacts:thorn_pendant', 'artifacts:vampiric_glove'
    ],
    plains: [
        'artifacts:bunny_hoppers', 'artifacts:kitty_slippers', 'artifacts:running_shoes'
    ],
    savanna: [
        'artifacts:cowboy_hat'
    ],
    desert: [
        'artifacts:cross_necklace'
    ],
    mine: [
        'artifacts:crystal_heart', 'artifacts:digging_claws', 'artifacts:lucky_scarf',
        'artifacts:night_vision_goggles', 'artifacts:panic_necklace', 'artifacts:pickaxe_heater',
        'artifacts:power_glove', 'artifacts:superstitious_hat', 'artifacts:universal_attractor'
    ],
    deep_dark: [
        'artifacts:scarf_of_invisibility'
    ],
    frozen: [
        'artifacts:snowshoes'
    ],
    arcane: [
        'reliquified_ars_nouveau:architects_staff', 'reliquified_ars_nouveau:archmage_glove',
        'reliquified_ars_nouveau:ballistarian_bracer', 'reliquified_ars_nouveau:cloak_of_concealment',
        'reliquified_ars_nouveau:emblem_of_assault', 'reliquified_ars_nouveau:emblem_of_defense',
        'reliquified_ars_nouveau:emblem_of_devotion', 'reliquified_ars_nouveau:flaming_bracer',
        'reliquified_ars_nouveau:horn_of_the_wild_hunter', 'reliquified_ars_nouveau:illusionists_mantle',
        'reliquified_ars_nouveau:mana_ring', 'reliquified_ars_nouveau:quantum_bubble',
        'reliquified_ars_nouveau:ring_of_last_will', 'reliquified_ars_nouveau:ring_of_thrift',
        'reliquified_ars_nouveau:spiked_cloak', 'reliquified_ars_nouveau:staff_of_the_spectral_walker',
        'reliquified_ars_nouveau:whirling_broom', 'reliquified_ars_nouveau:whirlisprig_petals',
        'reliquified_ars_nouveau:wing_of_the_wild_stalker'
    ],
}

let relicLootGroups = [
    { items: 'end', dimension: 'minecraft:the_end', weight: 100 },
    { items: 'end', tables: 'end', weight: 500 },
    { items: 'village', tables: 'village', weight: 500 },
    { items: 'ocean', biome: 'ocean', weight: 300 },
    { items: 'any', weight: 100 },
    { items: 'nether', dimension: 'minecraft:the_nether', weight: 100 },
    { items: 'nether', tables: 'nether', weight: 500 },
    { items: 'forest', biome: 'forest', weight: 300 },
    { items: 'jungle', biome: 'jungle', weight: 300 },
    { items: 'bastion', tables: 'bastion', weight: 500 },
    { items: 'cave', biome: 'cave', weight: 300 },
    { items: 'overworld', dimension: 'minecraft:overworld', weight: 100 },
    { items: 'mountain', biome: 'mountain', weight: 300 },
    { items: 'swamp', biome: 'swamp', weight: 300 },
    { items: 'plains', biome: 'plains', weight: 300 },
    { items: 'savanna', biome: 'savanna', weight: 300 },
    { items: 'desert', biome: 'desert', weight: 300 },
    { items: 'mine', tables: 'mine', weight: 500 },
    { items: 'deep_dark', biome: 'deep_dark', weight: 500 },
    { items: 'frozen', biome: 'frozen', weight: 300 },
    { items: 'frozen', biome: 'taiga', weight: 300 },
    { items: 'arcane', biome: 'arcane', weight: 600 },
    { items: 'arcane', tables: 'arcane', weight: 600 },
]

let relicLootPredicateOrder = ['village', 'nether', 'end', 'mine', 'bastion', 'arcane']

function relicLootPredicate(name) {
    let byPath = `\\w+:chests\\/[\\w\\/]*(?:${relicLootTableWords[name]})`
    if (name == 'nether') return `(?:${byPath}|minecraft:chests\\/ruined_portal$)`
    if (name == 'arcane') return `(?:${byPath}|\\w*ars\\w*:chests\\/)`
    return byPath
}

function relicLootClassPattern(mask) {
    let source = '^(?=\\w+:chests\\/[\\w\\/]*\\w[\\w\\/]*$)'
    relicLootPredicateOrder.forEach((name, index) => {
        source += (mask >> index & 1 ? '(?=' : '(?!') + relicLootPredicate(name) + ')'
    })
    return new RegExp(source + '.*$')
}

let relicLootRealizedMasks = null
let relicLootPredicateRegexes = null

function relicLootTableMask(id) {
    if (!/^\w+:chests\/[\w\/]*\w[\w\/]*$/.test(id)) return -1
    if (!relicLootPredicateRegexes) relicLootPredicateRegexes = relicLootPredicateOrder.map(name => new RegExp('^' + relicLootPredicate(name)))
    let mask = 0
    relicLootPredicateRegexes.forEach((regex, index) => {
        if (regex.test(id)) mask |= 1 << index
    })
    return mask
}

function relicLootEntry(group) {
    let items = relicLootItemSets[group.items]
    let entry = items.length == 1 ? LootEntry.of(items[0]) : LootEntry.tag(`milf:loot/relics/${group.items}`, true)
    entry = entry.withWeight(group.weight)
    if (group.dimension || group.biome) {
        let predicate = {}
        if (group.dimension) predicate.dimension = group.dimension
        if (group.biome) predicate.biomes = `#milf:loot/relics/${group.biome}`
        entry = entry.when(c => c.matchCustomCondition({ condition: 'minecraft:location_check', predicate: predicate }))
    }
    return entry
}

ServerEvents.tags('worldgen/biome', event => {
    Object.keys(relicLootBiomes).forEach(name => event.add(`milf:loot/relics/${name}`, relicLootBiomes[name]))
})

LootJS.lootTables(event => {
    let found = {}
    event.getLootTableIds().forEach(id => {
        let mask = relicLootTableMask(String(id))
        if (mask >= 0) found[mask] = true
    })
    relicLootRealizedMasks = Object.keys(found).map(Number)
})

LootJS.modifiers(event => {
    event.removeGlobalModifiers('relics:relic_loot', /^artifacts:inject\/.*$/)
    let masks = relicLootRealizedMasks
    if (!masks) {
        masks = []
        for (let mask = 0; mask < 1 << relicLootPredicateOrder.length; mask++) masks.push(mask)
    }
    console.info(`[relic loot] ${masks.length} table classes, realized: ${relicLootRealizedMasks != null}`)
    masks.forEach(mask => {
        let groups = relicLootGroups.filter(group => !group.tables || mask >> relicLootPredicateOrder.indexOf(group.tables) & 1)
        if (!groups.length) return
        event.addTableModifier(relicLootClassPattern(mask)).pool(pool => {
            pool.when(c => c.randomChance(relicLootChance))
            groups.forEach(group => pool.addEntry(relicLootEntry(group)))
        })
    })
})
