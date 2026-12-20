// https://github.com/StarskyXIII/Collapsible_Groups/wiki/Modpack-Guide-KubeJS
function emixxGroupTitle(entry) {
    if (entry.title) return entry.title
    return entry.name
        .split("_")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ")
}

function emixxItemIdsWhere(test) {
    let ids = []
    for (let item of $BuiltInRegistries.ITEM) {
        if (test(item)) ids.push(String($BuiltInRegistries.ITEM.getKey(item)))
    }
    return ids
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
]

RecipeViewerEvents.groupEntries("item", (event) => {
    for (let entry of global.emixxGroups) {
        let filter = entry.type === "tag" ? `#${entry.tag}` : entry.items
        event.group(filter, `${entry.mod || "milf"}:${entry.name}`, emixxGroupTitle(entry))
    }

    for (let entry of emixxClassGroups) {
        event.group(emixxItemIdsWhere(entry.test), `${entry.mod}:${entry.name}`, emixxGroupTitle(entry))
    }
})
