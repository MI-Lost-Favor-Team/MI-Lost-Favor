ServerEvents.tags('item', event => {

    event.removeAllTagsFrom([
        'malum:copper_nugget',
    ])

    global.miImpetusMaterials.forEach(material => {
        event.add('malum:impetus', `modern_industrialization:${material}_impetus`)
        event.add('malum:metal_impetus', `modern_industrialization:${material}_impetus`)
        event.add('malum:fractured_impetus', `modern_industrialization:${material}_fractured_impetus`)
        event.add('malum:fractured_metal_impetus', `modern_industrialization:${material}_fractured_impetus`)
        event.add('malum:metal_nodes', `modern_industrialization:${material}_node`)
    })

})


ServerEvents.tags('block', event => {

    event.add('milf:spirited_glass', [
        'malum:infernal_spirited_glass',
        'malum:earthen_spirited_glass',
        'malum:aqueous_spirited_glass',
        'malum:aerial_spirited_glass',
        'malum:eldritch_spirited_glass',
        'malum:arcane_spirited_glass',
        'malum:wicked_spirited_glass',
        'malum:sacred_spirited_glass',
    ])

})
