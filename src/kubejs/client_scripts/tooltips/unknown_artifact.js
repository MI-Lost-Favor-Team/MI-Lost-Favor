//priority: 2
ItemEvents.modifyTooltips(event => {
    event.modify("milf:unknown_artifact", tooltip => tooltip.dynamic("milf:unknown_artifact"))
})

ItemEvents.dynamicTooltips("milf:unknown_artifact", event => {
    let data = event.item.customData
    let relic = String(data.getString("relic"))
    if (relic) {
        let tier = String(data.getString("tier")) || "common"
        event.add(Text.of(`<relic_${tier}>${Item.of(relic).hoverName.string}</relic_${tier}>`))
    }
    event.add(Text.translate("milf.unknown_artifact.tooltip").color("#9A98A8"))
})
