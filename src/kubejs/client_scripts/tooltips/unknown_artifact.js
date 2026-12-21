//priority: 2
ItemEvents.modifyTooltips(event => {
    event.modify("milf:unknown_artifact", tooltip => tooltip.dynamic("milf:unknown_artifact"))
})

ItemEvents.dynamicTooltips("milf:unknown_artifact", event => {
    let data = event.item.customData
    let runes = String(data.getString("runes"))
    if (!runes) return

    let tier = String(data.getString("tier")) || "common"
    event.add(Text.of(`<rune_${tier}>${runes.split("").join(" ")}</rune_${tier}>`))
})
