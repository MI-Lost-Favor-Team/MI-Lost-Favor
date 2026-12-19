
function milfChoppingBlockRecipe (event, args) {
    let recipe = {
        type: "milf:chopping_block",
        tool: args.tool || {tag : "minecraft:axes"},
        input: Object.assign({}, args.inputItems[0][0], { count: 1 }),
        output: Object.assign({},args.outputItems[0][0], {count: args.outputItems[0][1] || 1}),
    }
    if(!args.compatOff){
        miMachineRecipe(event, {energy:2, time:100, machine:"modern_industrialization:cutting_machine",
            inputItems:args.inputItems,
            outputItems: [[{ item: recipe.output.id }, recipe.output.count]],
            inputFluids:[[{fluid:"modern_industrialization:lubricant"}, 1]]
        })
    }
    if(args.removeRecipe){event.remove({output: args.outputItems[0][0].id})}
    event.custom(recipe)
}

ServerEvents.recipes(event => {

    milfChoppingBlockRecipe(event,{
        inputItems:[[{tag: "c:bones"}]],
        outputItems:[[{id:"ytech:bone_needle"}]],
        tool: {tag : "milf:knives"},
        removeRecipe: true
    })

    milfChoppingBlockRecipe(event,{
        inputItems:[[{item: "modern_industrialization:tin_nugget"}]],
        outputItems:[[{id:"milf:needle"}]],
        tool: {tag : "milf:knives"},
    })

    milfChoppingBlockRecipe(event, {
        inputItems: [[{ item: "minecraft:iron_ingot" }]],
        outputItems: [[{ id: "starcatcher:hook" }]],
        tool: neoCompound([
            { item: "ytech:lead_file" },
            { item: "ytech:bronze_file" }
        ]),
    })

    milfChoppingBlockRecipe(event, {
        inputItems: [[{ item: "minecraft:iron_nugget" }]],
        outputItems: [[{ id: "milf:fire_striker" }]],
        tool: neoCompound([
            { item: "ytech:lead_file" },
            { item: "ytech:bronze_file" }
        ]),
    })

    milfChoppingBlockRecipe(event, {
        inputItems: [[{ tag: "minecraft:wooden_slabs" }]],
        outputItems: [[{ id: "minecraft:stick" }, 2]],
        tool: { tag: "minecraft:axes" },
        removeRecipe: true,
        compatOff:true
    })

    milfChoppingBlockRecipe(event,{
        inputItems:[[{item: "ytech:terracotta_bricks"}]],
        outputItems:[[{id:"ytech:terracotta_aqueduct"}]],
        tool: neoCompound([
            { item: "ytech:lead_hammer" },
            { tag: "modern_industrialization:forge_hammer_tools" }
        ]),
        removeRecipe:true
    })

    milfChoppingBlockRecipe(event,{
        inputItems:[[{item: "minecraft:mud_bricks"}]],
        outputItems:[[{id:"ytech:mudbrick_aqueduct"}]],
        tool: neoCompound([
            { item: "ytech:lead_hammer" },
            { tag: "modern_industrialization:forge_hammer_tools" }
        ]),
        removeRecipe:true
    })

    milfChoppingBlockRecipe(event,{
        inputItems:[[{item: "minecraft:stone_bricks"}]],
        outputItems:[[{id:"ytech:stone_aqueduct"}]],
        tool: neoCompound([
            { item: "ytech:lead_hammer" },
            { tag: "modern_industrialization:forge_hammer_tools" }
        ]),
        removeRecipe:true
    })

    milfChoppingBlockRecipe(event, {
        inputItems: [[{ tag: "minecraft:terracotta" }]],
        outputItems: [[{ id: "modern_industrialization:brick_dust" }, 2]],
        tool: neoCompound([
            { item: "ytech:lead_hammer" },
            { tag: "modern_industrialization:forge_hammer_tools" }
        ]),
        compatOff: true
    })

    milfChoppingBlockRecipe(event, {
        inputItems: [[{ item: "milf:potsherd" }]],
        outputItems: [[{ id: "modern_industrialization:brick_tiny_dust" }]],
        tool: neoCompound([
            { item: "ytech:lead_hammer" },
            { tag: "modern_industrialization:forge_hammer_tools" }
        ]),
        compatOff: true
    })

    milfChoppingBlockRecipe(event, {
        inputItems: [[{ item: "minecraft:coal_block" }]],
        outputItems: [[{ id: "modern_industrialization:coal_crushed_dust" }, 2]],
        tool: neoCompound([
            { item: "ytech:lead_hammer" },
            { tag: "modern_industrialization:forge_hammer_tools" }
        ]),
        compatOff: true
    })

    milfChoppingBlockRecipe(event, {
        inputItems: [[{ item: "minecraft:quartz_block" }]],
        outputItems: [[{ id: "modern_industrialization:quartz_crushed_dust" }, 1]],
        tool: neoCompound([
            { item: "modern_industrialization:iron_hammer" },
            { item: "modern_industrialization:steel_hammer" },
        ]),
        compatOff: true
    })

    milfChoppingBlockRecipe(event, {
        inputItems: [[{ item: "architects_palette:rotten_flesh_block" }]],
        outputItems: [[{ id: "milf:larva" }, 3]],
        tool: { item: "minecraft:stick" },
        compatOff:true
    })


    milfChoppingBlockRecipe(event, {
        outputItems: [[{ "id": "minecraft:stick" }, 2]],
        inputItems: [[{ "item": "milf:twig" }],],
        tool: { tag: "milf:knives" }  
    })

    milfChoppingBlockRecipe(event, {
        outputItems: [[{ "id": "ytech:bone_needle" }, 1]],
        inputItems: [[{ "tag": "c:foods/raw_fish" }],],
        tool: { tag: "milf:knives" }
    })

})