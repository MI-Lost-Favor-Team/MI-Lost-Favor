// https://github.com/StarskyXIII/Collapsible_Groups/wiki/Modpack-Guide-KubeJS
RecipeViewerEvents.groupEntries("item", (event) => {
    for (let entry of global.emixxGroups) {
        let filter = entry.type === "tag" ? `#${entry.tag}` : entry.items
        let title = entry.name
            .split("_")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ")

        event.group(filter, `${entry.mod || "milf"}:${entry.name}`, title)
    }
})
