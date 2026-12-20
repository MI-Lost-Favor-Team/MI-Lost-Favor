// https://github.com/StarskyXIII/Collapsible_Groups/wiki/Modpack-Guide-KubeJS
function emixxGroupTitle(entry) {
    if (entry.title) return entry.title
    return entry.name
        .split("_")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ")
}

let emixxDyeColors = [
    "white",
    "orange",
    "magenta",
    "light_blue",
    "yellow",
    "lime",
    "pink",
    "gray",
    "light_gray",
    "cyan",
    "purple",
    "blue",
    "brown",
    "green",
    "red",
    "black",
]

let emixxWoods = [
    "oak",
    "spruce",
    "birch",
    "jungle",
    "acacia",
    "dark_oak",
    "mangrove",
    "cherry",
    "bamboo",
    "crimson",
    "warped",
    "pale_oak",
]

function emixxVariantIds(entry) {
    let variants = []
    if (entry.type === "colors") variants = variants.concat(emixxDyeColors)
    if (entry.type === "woods" || entry.woods) variants = variants.concat(emixxWoods)
    let ids = variants.map((variant) =>
        entry.position === "prefix" ? `${entry.namespace}:${variant}_${entry.item}` : `${entry.namespace}:${entry.item}_${variant}`
    )
    ids.push(`${entry.namespace}:${entry.item}`)
    ids = ids.concat(entry.extra || []).filter((id) => Item.exists(id))
    if (entry.tag) ids.push(`#${entry.tag}`)
    return ids
}

function emixxItemIdsMatching(regex) {
    let ids = []
    for (let key of $BuiltInRegistries.ITEM.keySet()) {
        let id = String(key)
        if (regex.test(id)) ids.push(id)
    }
    return ids
}

function emixxItemIdsWhere(test) {
    let ids = []
    for (let item of $BuiltInRegistries.ITEM) {
        if (test(item)) ids.push(String($BuiltInRegistries.ITEM.getKey(item)))
    }
    return ids
}

function emixxMultitoolIds() {
    let tools = ["#minecraft:axes", "#minecraft:pickaxes", "#minecraft:shovels", "#minecraft:hoes", "#minecraft:swords"]
    let counts = {}
    for (let tag of tools) {
        for (let id of Ingredient.of(tag).itemIds) {
            counts[id] = (counts[id] || 0) + 1
        }
    }
    return Object.keys(counts).filter((id) => counts[id] >= 2)
}

let emixxClassGroups = [
    { mod: "minecraft", name: "animal_armors", title: "Animal Armor", test: (item) => item instanceof $AnimalArmorItem },
    { mod: "minecraft", name: "banner_patterns", title: "Banner Patterns", test: (item) => item instanceof $BannerPatternItem },
    { mod: "minecraft", name: "minecarts", title: "Minecarts", test: (item) => item instanceof $MinecartItem },
    { mod: "minecraft", name: "spawn_eggs", title: "Spawn Eggs", test: (item) => item instanceof $SpawnEggItem },
    {
        mod: "minecraft",
        name: "infested_blocks",
        title: "Infested Blocks",
        test: (item) => item instanceof $BlockItem && item.block instanceof $InfestedBlock,
    },
    {
        mod: "minecraft",
        name: "pressure_plates",
        title: "Pressure Plates",
        test: (item) => item instanceof $BlockItem && item.block instanceof $BasePressurePlateBlock,
    },
    {
        mod: "milf",
        name: "ie_multiblocks",
        title: "IE Multiblocks",
        test: (item) => item instanceof $BlockItem && item.block instanceof $IEMultiblockPartBlock,
    },
]

RecipeViewerEvents.groupEntries("item", (event) => {
    event.group(emixxMultitoolIds(), "milf:multitools", "Multitools")

    for (let entry of global.emixxGroups) {
        let filter = entry.items
        if (entry.type === "tag") filter = `#${entry.tag}`
        if (entry.type === "colors" || entry.type === "woods") filter = emixxVariantIds(entry)
        if (entry.type === "pattern") {
            filter = emixxItemIdsMatching(new RegExp(entry.regex))
            if (entry.tag) filter.push(`#${entry.tag}`)
        }
        event.group(filter, `${entry.mod || "milf"}:${entry.name}`, emixxGroupTitle(entry))
    }

    for (let entry of emixxClassGroups) {
        event.group(emixxItemIdsWhere(entry.test), `${entry.mod}:${entry.name}`, emixxGroupTitle(entry))
    }
})
