ServerEvents.generateData("before_mods", event => {

    global.oresWithSamples.forEach(entry => {
        let { itemName, color, oreData, oreTier } = entry
        let depositName = entry.depositName || itemName

        let depositJson = {
            "name": depositName,
            "color": "0X" + color.toString(16),
            "display_item": oreData.displayItem,
            "ore_tier": oreTier,
            "stage_name": itemName + "_ore"
        }

        event.json(`milf:milf/deposits/${depositName}`, depositJson)
    })



})