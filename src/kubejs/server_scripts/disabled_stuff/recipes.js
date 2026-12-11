ServerEvents.recipes(event => {
    let itemEntries = global.disabledItems
    let removeOutputs = []
    let removeInputs = []

    itemEntries.forEach(entry => {
        let itemId = entry.id
        let replaceWithId = entry.replaceData.id
        let regexMapping = entry.replaceData.regexMapping

        if (regexMapping) {
            getItemIdsByRegex(itemId).forEach(id => {
                let material = id.match(itemId)[1]
                let replaceWithRegexId = regexMapping(material)
                entry.replaceData.in.forEach(replaceInfo => {
                    switch (replaceInfo) {
                        case "RECIPE_INPUTS":
                            event.replaceInput({ input: id }, id, replaceWithRegexId)
                            break

                        case "RECIPE_OUTPUTS":
                            event.replaceOutput({ output: id }, id, replaceWithRegexId)
                            break
                    }
                })
                
                
            })
        }

        if (replaceWithId == null){
            removeOutputs.push(itemId)
            removeInputs.push(itemId)
        } else {
            let isInput = false
            let isOutput = false
            entry.replaceData.in.forEach(replaceInfo => {
                switch (replaceInfo) {
                    case "RECIPE_INPUTS":
                        event.replaceInput({ input: itemId }, itemId, replaceWithId)
                        isInput = true
                        break

                    case "RECIPE_OUTPUTS":
                        event.replaceOutput({ output: itemId }, itemId, replaceWithId)
                        isOutput = true
                        break
                }
            })

            if (isOutput && !isInput){
                removeInputs.push(itemId)
            }

            if (!isOutput && isInput) {
                removeOutputs.push(itemId)
            }

            if (!isOutput && !isInput){
                removeInputs.push(itemId)
                removeOutputs.push(itemId)
            }

        }
    })

    let fluidEntries = global.disabledFluids

    fluidEntries.forEach(entry => {
        let fluidId = entry.id
        let replaceWithId = entry.replaceData.id

        let fluid = Fluid.of(fluidId)

        let bucket = fluid.getFluid().bucket

        if (bucket){
            removeOutputs.push(bucket.getId())
            removeInputs.push(bucket.getId())
        }
        

        if (replaceWithId == null) {
            event.remove({ output: fluid })
            event.remove({ input: fluid })
        } else {

            let replaceWithFluid = Fluid.of(replaceWithId)

            let isInput = false
            let isOutput = false
            entry.replaceData.in.forEach(replaceInfo => {
                switch (replaceInfo) {
                    case "RECIPE_INPUTS":
                        event.replaceInput({ input: fluid }, fluid, replaceWithFluid)
                        isInput = true
                        break

                    case "RECIPE_OUTPUTS":
                        event.replaceOutput({ output: fluid }, fluid, replaceWithFluid)
                        isOutput = true
                        break
                }
            })

            if (isOutput && !isInput) {
                event.remove({ input: fluid })
            }

            if (!isOutput && isInput) {
                event.remove({ output: fluid })
            }

            if (!isOutput && !isInput) {
                event.remove({ input: fluid })
                event.remove({ output: fluid })
            }

        }
    })

    if (removeOutputs.length) event.remove({ output: removeOutputs })
    if (removeInputs.length) event.remove({ input: removeInputs })
})