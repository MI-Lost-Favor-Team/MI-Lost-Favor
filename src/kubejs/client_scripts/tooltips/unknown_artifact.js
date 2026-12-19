//priority: 2
ItemEvents.modifyTooltips(event => {
    event.modify("milf:unknown_artifact", tooltip => tooltip.dynamic("milf:unknown_artifact"))
})

ItemEvents.dynamicTooltips("milf:unknown_artifact", event => {
    let data = event.item.customData
    let relic = String(data.getString("relic"))
    if (!relic) return

    let tier = String(data.getString("tier")) || "common"
    let runes = relic.split(":")[1].replace(/_/g, " ").split("").join(" ")

    event.add(Text.of(`<rune_${tier}>${runes}</rune_${tier}>`))
})
