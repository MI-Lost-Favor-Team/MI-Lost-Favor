ServerEvents.generateData("before_mods", event => {

    global.oresWithSamples.forEach(entry => {
        let { itemName, color, oreData, oreTier } = entry

        let depositJson = {
            "name": itemName,
            "color": "0X" + color.toString(16),
            "display_item": oreData.displayItem,
            "ore_tier": oreTier,
            "stage_name": itemName + "_ore"
        }

        let oreToDepositName = {
            bauxite: "aluminum",
            ancient_debris: "nether_gold"
        }

        let depositName = itemName

        if (oreToDepositName[itemName]){
            depositJson.name = oreToDepositName[itemName]
            depositName = oreToDepositName[itemName]
        }

        event.json(`milf:milf/deposits/${depositName}`, depositJson)
    })



})