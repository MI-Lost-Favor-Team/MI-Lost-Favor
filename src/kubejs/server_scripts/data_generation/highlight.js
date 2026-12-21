ServerEvents.generateData("before_mods", event => {

    let highlightJson = {
        replace:false,
        values:{
            "immersiveengineering:concrete":{
                color: "0xc6b2db",
                items: "modern_industrialization:steel_rod"
            }
        }
    }

    global.oresWithSamples.forEach(entry => {
        let { itemName, color, oreData, oreTier } = entry


        highlightJson.values[`milf:${itemName}_ore_sample`] = {
            color: "0X" + color.toString(16),
            stage: itemName+"_ore",
            tooltip: "milf.highlight_tooltip.atlas_marker"
        }

        


    })

    event.json(`milf:data_maps/block/highlight_color_groups`, highlightJson)


})