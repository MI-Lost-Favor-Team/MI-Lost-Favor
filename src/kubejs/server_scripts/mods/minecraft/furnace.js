ServerEvents.recipes(event => {
    const remove_by_id = [
        'minecraft:iron_nugget_from_smelting',
        /modern_industrialization:materials\/.*\/smelting\/tiny_dust_to_nugget_smelting/
    ]

    remove_by_id.forEach(id => {
        event.remove({type: "minecraft:smelting", id: id})

    });

    event.remove({ id: "minecraft:glass" })
    event.smelting("minecraft:glass", "#minecraft:smelts_to_glass").xp(0.1).id("minecraft:glass")

})

KubeJSTweaks.beforeRecipes(event =>{

    const disableByRecipeID = [
       "minecraft:nether_brick",
    ]

    disableByRecipeID.forEach(id =>{
        event.disable(id)
    })
    

})