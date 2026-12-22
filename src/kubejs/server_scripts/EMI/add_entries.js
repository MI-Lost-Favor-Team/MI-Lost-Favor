RecipeViewerEvents.addEntries('item', event => {
	const sealedGear = (rarity, color) => Item.of(`milf:sealed_gear[apotheosis:rarity="apotheosis:${rarity}",item_name='{"translate":"milf.emi_info.sealed_gear.name.${rarity}","color":"${color}"}']`)

	event.add(['milf:faded_tome', sealedGear('epic', '#BB00BB'), sealedGear('mythic', '#ED7014')])
})
