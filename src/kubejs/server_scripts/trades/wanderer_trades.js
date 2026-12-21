MoreJS.updateOffer(event => {
    if (!event.isWanderer() && String(event.entity.type) !== "supplementaries:red_merchant") return
    // if (event.offer.result.id === "occultism:datura") {
    //     event.cancel()
    // }
    event.offer.replaceEmeralds(Item.of("devices:gold_coin"))

    let output = event.offer.getOutput()
    if (output.hasTag("milf:artifacts") || ARTIFACT_TIERS.meowthic.includes(String(output.id))) {
        event.offer.setOutput(toUnknownArtifact(output))
    }

    
})

MoreJS.wandererTrades(event => {
    event.addTrade(
        2,
        [
            TradeItem.of("devices:gold_coin", 16, 64),
            Item.of("minecraft:book", 1)],
        "enigmaticlegacyplus:enchantment_transposer"
    ).transform((offer) => {
        offer.maxUses = 4
    })

    event.addTrade(
        1,
        [TradeItem.of("devices:gold_coin", 5, 22)],
        TradeItem.of("clavis:lock_pick", 2, 6)
    ).transform((offer) => {
        offer.maxUses = 10
    })

    ARTIFACT_TIERS.meowthic.forEach(cat => {
        event.addTrade(
            2,
            [
                TradeItem.of("minecraft:cod", 3, 6),
                Item.of("devices:gold_coin", 1),
            ],
            cat
        ).transform((offer) => {
            offer.maxUses = 1
        })
    })

    Ingredient.of("#milf:artifacts").itemIds.forEach(relicId => {
        event.addTrade(
            2,
            [
                TradeItem.of("devices:gold_coin", 10, 50),
                Item.of("milf:artifact_dust", 1),
            ],
            relicId
        ).transform((offer) => {
            offer.maxUses = 1
        })
    })

})

