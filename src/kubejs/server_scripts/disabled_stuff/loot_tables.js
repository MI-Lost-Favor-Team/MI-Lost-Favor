LootJS.lootTables(event => {

    const lootTypes = LootType.values().map(type => type.name()).map(typeName => LootType[typeName])
    const tables = event.modifyLootTables(lootTypes)
    const removeFilters = []
    const removeSeen = {}

    global.disabledItems.forEach(entry => {
        let itemId = entry.id
        let replaceWithId = entry.replaceData.id
        let regexMapping = entry.replaceData.regexMapping

        if (regexMapping) {
            getItemIdsByRegex(itemId).forEach(id => {
                let material = id.match(itemId)[1]
                replaceItem(id, regexMapping(material))
            })
            return
        }

        if (replaceWithId != null && entry.replaceData.in.indexOf("LOOT_TABLES") != -1) {
            getItemIdsByRegex(itemId).forEach(id => replaceItem(id, replaceWithId))
            return
        }

        getItemIdsByRegex(itemId).forEach(id => {
            if (removeSeen[id]) return
            removeSeen[id] = true
            removeFilters.push(ItemFilter.item(id, false))
        })
    })

    if (removeFilters.length > 0) {
        tables.removeItem(removeFilters, true)
    }

    function replaceItem(itemId, replaceWithId) {
        tables.replaceItem(ItemFilter.item(itemId, false), replaceWithId, true)
    }

})
