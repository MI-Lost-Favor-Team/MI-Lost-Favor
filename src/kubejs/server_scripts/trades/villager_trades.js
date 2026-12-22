MoreJS.villagerTrades(event => {
    event.removeModdedTypedTrades([
        "immersiveengineering:outfitter",
        "immersiveengineering:gunsmith",
        "immersiveengineering:electrician",
        "immersiveengineering:machinist",
        "immersiveengineering:engineer",
        "ae2:fluix_researcher",
        "ars_nouveau:shady_wizard",
    ], [1, 5]
    )

})

MoreJS.updateOffer(event => {
    
    // if (event.offer.result.id === "tide:village_fishing_rod") {
    //     event.cancel()
    // }

})

MoreJS.updateOffer(event => {
    let offer = event.offer
    if (String(offer.getOutput().id) !== "minecraft:enchanted_book") return

    let sold = []
    event.allOffers.forEach(other => sold.push(String(other.getOutput().id)))

    let tomes = mobGearTagItems("#apotheosis:tomes")
    let notSold = tomes.filter(id => !sold.includes(id))

    offer.setOutput(Item.of(mobGearPick(notSold.length ? notSold : tomes)))
    offer.setFirstCost(Item.of(String(offer.getFirstCost().id), mobGearRandomInt(16, 32)))
    offer.setMaxUses(3)
})
