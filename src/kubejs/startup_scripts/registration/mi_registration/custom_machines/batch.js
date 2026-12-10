// registerBatchMIMachineFromExisting('advanced_large_steam_furnace', {
//     steam: true, casing: 'modern_industrialization:fire_clay_bricks', recipeType: "modern_industrialization:mi_furnace",
//     emiWorkstations: ["modern_industrialization:bronze_mi_furnace"],
//     shape: [['AAA', 'aaa', 'aaa'],
//     ['BAB', 'B B', 'BaB'],
//     ['AAA', 'a#a', 'aaa']],
//     shapeKeys: {
//         "A": { id: "modern_industrialization:fire_clay_bricks", hatches: MI_HATCHES.ALL },
//         "a": "modern_industrialization:bronze_plated_bricks",
//         "B": "modern_industrialization:bronze_machine_casing_pipe"
//     },
//     mainCasing: 'bronze_plated_bricks', mainOverlays: 'mi_furnace', frontOverlay: true,
//     batchsize: 8, costMulti: 0.75
// })

// registerBatchMIMachineFromExisting('advanced_steam_blast_furnace', {
//     steam: true, casing: 'steel_plated_bricks', recipeType: "modern_industrialization:blast_furnace",
//     emiWorkstations: ["modern_industrialization:steam_blast_furnace"],
//     shape: [['AaaaA', 'AaaaA', 'AaaaA', ' BBB '],
//     ['aaaaa', 'a   a', 'a   a', 'BAAAB'],
//     ['aaaaa', 'a   a', 'a   a', 'BAAAB'],
//     ['aaaaa', 'a   a', 'a   a', 'BAAAB'],
//     ['AaaaA', 'Aa#aA', 'AaaaA', ' BBB ']],
//     shapeKeys: {
//         "A": "immersiveengineering:blastbrick",
//         "a": { id: "extended_industrialization:steel_plated_bricks", hatches: MI_HATCHES.ALL },
//         "B": "immersiveengineering:slab_blastbrick"
//     },
//     mainCasing: 'steel_plated_bricks', mainOverlays: 'blast_furnace', frontOverlay: true,
//     batchsize: 8, costMulti: 0.75
// })

// registerBatchMIMachine('advanced_steam_alloy_smelter', {
//     steam: true, itemsIn: true, itemsOut: true, fluidsIn: true, fluidsOut: true, casing: 'steel_plated_bricks',
//     shape: [['AAaAA', 'AAaAA', 'AAaAA', 'BBaBB'],
//     ['AAbAA', 'A   A', 'A   A', 'BAaAB'],
//     ['abbba', 'a   a', 'a   a', 'aaaaa'],
//     ['AAbAA', 'A   A', 'A   A', 'BAaAB'],
//     ['AAaAA', 'AA#AA', 'AAaAA', 'BBaBB']],
//     shapeKeys: {
//         "A": "immersiveengineering:alloybrick",
//         "a": { id: "extended_industrialization:steel_plated_bricks", hatches: MI_HATCHES.ALL },
//         "B": "immersiveengineering:slab_alloybrick",
//         "b": "modern_industrialization:fire_clay_bricks"
//     },
//     pBar: { x: 88, y: 33, name: 'arrow' },
//     itemInputSlots: [[40, 35, 2, 1]],
//     itemOutputSlots: [[120, 35, 1, 1]],
//     mainCasing: 'steel_plated_bricks', mainOverlays: 'coke_oven', frontOverlay: true,
//     batchsize: 8, costMulti: 0.75
// })
registerBatchMIMachine('sifting_sanctum', {
    itemsIn: true, itemsOut: true, fluidsIn: true, casing: 'sourcestone_machine_casing',
    shape: [[' AAA ', 'ABBBA', 'ABBBA', 'ABBBA', ' AAA '],
            ['AbbbA', 'B   B', 'B   B', 'B   B', 'ACCCA'],
            ['AbbbA', 'B   B', 'B   B', 'B   B', 'ACcCA'],
            ['AbbbA', 'B   B', 'B   B', 'B   B', 'ACCCA'],
            [' A#A ', 'ABBBA', 'ABBBA', 'ABBBA', ' AAA ']],
    shapeKeys: {
        "A": { id: "ars_nouveau:sourcestone", hatches: MI_HATCHES.ITEM.concat(MI_HATCHES.INPUT.FLUID, MI_HATCHES.INPUT.ENERGY) },
        "B": { id: "malum:earthen_spirited_glass", tag: "milf:spirited_glass" },
        "b": "chipped:tiny_brick_bordered_sandstone",
        "C": { id: "ars_nouveau:sourcestone_large_bricks", tag: "ars_nouveau:purple_bricks" },
        "c": "malum:block_of_brilliance"
    },
    pBar: { x: 66, y: 35, name: 'arrow' },
    itemInputSlots: [[40, 25, 1, 1]],
    fluidInputSlots: [[40, 47, 1, 1]],
    itemOutputSlots: [[96, 27, 3, 2]],
    mainCasing: 'sourcestone_machine_casing', mainOverlays: 'blast_furnace', frontOverlay: true,
    batchsize: 1, costMulti: 1, multiblockTier: true
})
