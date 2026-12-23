RecipeViewerEvents.addInformation('item', event => {
	event.add('immersiveengineering:concrete', [
		Text.translate('milf.emi_info.concrete')
	])
	event.add([
		'devices:bronze_coin',
		'devices:silver_coin',
		'devices:gold_coin',
		'devices:orichalcum_coin',
		'devices:mithril_coin',
		'devices:platinum_coin'
	], ['header', 'loot', 'fishing', 'bounty', 'goblin', 'dig_spot'].map(key => Text.translate(`milf.emi_info.coins.${key}`)))
	event.add([
		'milf:everburning_roots',
		'milf:everburning_roots_veins',
		'milf:everburning_roots_heart',
		'milf:everburning_roots_vine',
		'milf:everburning_roots_vine_block'
	], [
		Text.translate('milf.emi_info.everburning_roots')
	])
	event.add([
		'hexerei:mandrake_plant',
		'hexerei:belladonna_plant',
		'hexerei:mugwort_bush',
		'hexerei:yellow_dock_bush'
	], [
		Text.translate('milf.emi_info.hexerei_herb')
	])
	event.add([
		'hexerei:mandrake_root',
		'hexerei:mandrake_flowers',
		'hexerei:belladonna_flowers',
		'hexerei:belladonna_berries',
		'hexerei:mugwort_flowers',
		'hexerei:mugwort_leaves',
		'hexerei:yellow_dock_flowers',
		'hexerei:yellow_dock_leaves'
	], [
		Text.translate('milf.emi_info.hexerei_herb_harvest')
	])
	event.add('hexerei:sage_seed', [
		Text.translate('milf.emi_info.hexerei_sage_seed')
	])
	event.add('hexerei:sage', [
		Text.translate('milf.emi_info.hexerei_sage')
	])
	event.add('hexerei:flowering_lily_pad', [
		Text.translate('milf.emi_info.hexerei_flowering_lily_pad')
	])
	event.add('hexerei:willow_sapling', [
		Text.translate('milf.emi_info.hexerei_willow_sapling')
	])
	event.add('hexerei:witch_hazel_sapling', [
		Text.translate('milf.emi_info.hexerei_witch_hazel_sapling')
	])
	event.add('hexerei:mahogany_sapling', [
		Text.translate('milf.emi_info.hexerei_mahogany_sapling')
	])
	event.add('paganbless:black_thorn_sapling', [
		Text.translate('milf.emi_info.paganbless_black_thorn_sapling')
	])
	event.add([
		'enchanted:rowan_sapling',
		'enchanted:hawthorn_sapling',
		'enchanted:alder_sapling'
	], [
		Text.translate('milf.emi_info.enchanted_sapling')
	])
	event.add([
		'enchanted:rowan_log',
		'enchanted:rowan_leaves',
		'enchanted:rowan_berries',
		'enchanted:hawthorn_log',
		'enchanted:hawthorn_leaves',
		'enchanted:alder_log',
		'enchanted:alder_leaves'
	], [
		Text.translate('milf.emi_info.enchanted_tree')
	])
	event.add('milf:faded_tome', [
		Text.translate('milf.emi_info.faded_tome.source'),
		Text.of(' '),
		Text.translate('milf.emi_info.faded_tome.use'),
		Text.of(' '),
		Text.translate('milf.emi_info.faded_tome.reopen'),
		Text.of(' '),
		Text.translate('milf.emi_info.faded_tome.treasure')
	])
	event.add('milf:sealed_gear', [
		Text.translate('milf.emi_info.sealed_gear.source'),
		Text.of(' '),
		Text.translate('milf.emi_info.sealed_gear.use'),
		Text.translate('milf.emi_info.sealed_gear.epic'),
		Text.translate('milf.emi_info.sealed_gear.mythic'),
		Text.of(' '),
		Text.translate('milf.emi_info.sealed_gear.salvage')
	])
	event.add(['enigmaticlegacyplus:evil_essence', 'enigmaticlegacyplus:abyssal_heart', 'milf:soul_of_the_helpless'], [
		Text.translate('milf.cursed_drops')
	])
	event.add(['milf:crimson_veil_vial', 'milf:crimson_veil_elixir'], [
		Text.translate('milf.emi_info.crimson_veil_vial.blood'),
		Text.of(' '),
		Text.translate('milf.emi_info.crimson_veil_vial.use'),
		Text.of(' '),
		Text.translate('milf.emi_info.crimson_veil_vial.cost')
	])
})