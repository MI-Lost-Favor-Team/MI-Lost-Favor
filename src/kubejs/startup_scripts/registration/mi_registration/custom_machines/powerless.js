registerPowerlessMIMachine('multiblock_packer_3000_safety_regulations_edition', {
    itemsIn: true, itemsOut: true, casing: 'sheetmetal_steel_casing',
    shape: [['caBac', 'abbba', 'CbDbC', 'abbba', 'AaBaA'],
    ['aAAAa', 'e   e', 'e   e', 'e   e', 'aaBaa'],
    ['BAAAB', 'e   e', 'd   E', 'e   e', 'BBBBB'],
    ['aAAAa', 'e   e', 'e   e', 'e   e', 'aaBaa'],
    ['caBac', 'abbba', 'Cb#bC', 'abbba', 'AaBaA']],
    shapeKeys: {
        "A": { id: "immersiveengineering:slab_sheetmetal_steel", stateProperties: { type: "bottom" } },
        "c": { id: "immersiveengineering:slab_sheetmetal_steel", stateProperties: { type: "top" } },
        "a": { id: "immersiveengineering:sheetmetal_steel", hatches: MI_HATCHES.ALL },
        "B": "immersiveengineering:steel_scaffolding_standard",
        "b": { id: "xkdeco:hollow_steel_beam", stateProperties: { east: "tall", north: "none", south: "none", up: "false", west: "tall" } },
        "e": { id: "xkdeco:hollow_steel_beam", stateProperties: { east: "none", north: "tall", south: "tall", up: "false", west: "none" } },
        "C": "immersiveengineering:light_engineering",
        "D": { id: "immersiveengineering:logic_unit", stateProperties: { facing: "south" } },
        "E": { id: "immersiveengineering:logic_unit", stateProperties: { facing: "west" } },
        "d": { id: "immersiveengineering:logic_unit", stateProperties: { facing: "east" } }
    },
    pBar: { x: 54, y: 69, name: 'square' },
    //itemInputSlots: [[20, 35, 2, 1], [20, 53, 1, 1], [74, 35, 2, 1], [92, 53, 1, 1], [20, 107, 2, 1], [20, 89, 1, 1], [74, 107, 2, 1], [92, 89, 1, 1]],
    itemInputSlots: [[20, 35, 2, 2], [74, 35, 2, 2], [20, 89, 2, 2], [74, 89, 2, 2]],
    itemOutputSlots: [[56, 71, 1, 1]],
    mainCasing: 'treated_wood_casing', mainOverlays: 'multiblock_packer', frontOverlay: true
})

registerPowerlessMIMachine('deepbronze_fish_farm', {
    itemsIn: true, fluidsIn: true, fluidsOut: true, itemsOut: true, casing: 'riveted_deepbronze',
    shape: [['       ', '       ', '   A   ', '       ', '       '],
        [' aBbBa ', ' CcccC ', ' CcccC ', ' CcccC ', ' aBDBa '],
        [' dEeEd ', ' cFFFc ', ' cFFFc ', ' cfffc ', ' dGeGd '],
        [' begeb ', ' cFHFc ', 'JcFhFcj', ' cfIfc ', ' iegei '],
        [' dEeEd ', ' cFFFc ', ' cFFFc ', ' cfffc ', ' dGeGd '],
        [' aB#Ba ', ' CcccC ', ' CcccC ', ' CcccC ', ' aBbBa '],
        ['       ', '       ', '   K   ', '       ', '       ']],
    shapeKeys: {
        "A": {
            "id": "abyssal_decor:big_deepbronze_grate",
            "hatches": null,
            "stateProperties": { face: "wall", facing: "north" }
        },
        "J": {
            "id": "abyssal_decor:big_deepbronze_grate",
            "hatches": null,
            "stateProperties": { face: "wall", facing: "west" }
        },
        "K": {
            "id": "abyssal_decor:big_deepbronze_grate",
            "hatches": null,
            "stateProperties": { face: "wall", facing: "south" }
        },
        "j": {
            "id": "abyssal_decor:big_deepbronze_grate",
            "hatches": null,
            "stateProperties": { face: "wall", facing: "east" }
        },
        "a": {
            "id": "abyssal_decor:riveted_deepbronze",
            "hatches": MI_HATCHES.ALL,
        },
        "B": {
            "id": "abyssal_decor:large_deepbronze_pipe",
            "hatches": null,
            "stateProperties": { axis: "x" }
        },
        "b": {
            "id": "abyssal_decor:deepbronze_trim",
            "hatches": null,
            "stateProperties": { axis: "y" }
        },
        "C": {
            "id": "abyssal_decor:large_deepbronze_pipe",
            "hatches": null,
            "stateProperties": { axis: "y" }
        },
        "c": {
            "id": "ae2:quartz_glass",
            "hatches": null
        },
        "D": {
            "id": "abyssal_decor:deepbronze_trim",
            "hatches": null,
            "stateProperties": { axis: "z" }
        },
        "d": {
            "id": "abyssal_decor:large_deepbronze_pipe",
            "hatches": null,
            "stateProperties": { axis: "z" }
        },
        "E": {
            "id": "minecraft:sand",
            "hatches": null
        },
        "e": {
            "id": "abyssal_decor:coil_lantern",
            "hatches": null
        },
        "F": {
            "id": "minecraft:water",
            "hatches": null
        },
        "f": {
            "id": "minecraft:water",
            "hatches": null
        },
        "G": {
            "id": "xkdeco:factory_vent_fan",
            "hatches": null,
            "stateProperties": { facing: "up" }
        },
        "g": {
            "id": "embers:archaic_light",
            "hatches": null
        },
        "H": {
            "id": "abyssal_decor:tall_deepbronze_spire",
            "hatches": null,
            "stateProperties": { face: "floor", facing: "west" }
        },
        "h": {
            "id": "abyssal_decor:seabrass_catalyst",
            "hatches": null,
            "stateProperties": { facing: "west" }
        },
        "I": {
            "id": "abyssal_decor:tall_deepbronze_spire",
            "hatches": null,
            "stateProperties": { face: "ceiling", facing: "north" }
        },
        "i": {
            "id": "abyssal_decor:deepbronze_trim",
            "hatches": null,
            "stateProperties": { axis: "x" }
        }
    },
    pBar: { x: 77, y: 33, name: "fish" },
    //itemInputSlots: [[20, 35, 2, 1], [20, 53, 1, 1], [74, 35, 2, 1], [92, 53, 1, 1], [20, 107, 2, 1], [20, 89, 1, 1], [74, 107, 2, 1], [92, 89, 1, 1]],
    itemInputSlots: [[56, 27, 1, 2]],
    itemOutputSlots: [[102, 27, 1, 2]],
    mainCasing: 'deepbronze_trim', mainOverlays: "packer", frontOverlay: true
})

registerPowerlessMIMachine('sifting_sanctum', {
    itemsIn: true, itemsOut: true, fluidsIn: true, casing: 'sourcestone_machine_casing',
    shape: [[' AAA ', 'ABBBA', 'ABBBA', 'ABBBA', ' AAA '],
            ['AbbbA', 'B   B', 'B   B', 'B   B', 'ACCCA'],
            ['AbbbA', 'B   B', 'B   B', 'B   B', 'ACcCA'],
            ['AbbbA', 'B   B', 'B   B', 'B   B', 'ACCCA'],
            [' A#A ', 'ABBBA', 'ABBBA', 'ABBBA', ' AAA ']],
    shapeKeys: {
        "A": { id: "ars_nouveau:sourcestone", hatches: MI_HATCHES.ITEM.concat(MI_HATCHES.INPUT.FLUID) },
        "B": { id: "malum:earthen_spirited_glass", tag: "milf:spirited_glass" },
        "b": "chipped:tiny_brick_bordered_sandstone",
        "C": { id: "ars_nouveau:sourcestone_large_bricks", tag: "ars_nouveau:purple_bricks" },
        "c": "malum:block_of_brilliance"
    },
    pBar: { x: 66, y: 35, name: 'arrow' },
    itemInputSlots: [[40, 25, 1, 1]],
    fluidInputSlots: [[40, 47, 1, 1]],
    itemOutputSlots: [[96, 27, 3, 2]],
    mainCasing: 'sourcestone_machine_casing', mainOverlays: 'blast_furnace', frontOverlay: true
})

registerSinglePowerlessMIMachine('not_so_multi_but_still_block_packer_2099_3x3x3_edition', {
    itemsIn: true, itemsOut: true,
    pBar: { x: 78, y: 69, name: 'square' }, guiheight: 240,
    slots: { iIn: 12, iOut: 1 },
    itemSlots: [[44, 35, 2, 1], [44, 53, 1, 1], [98, 35, 2, 1], [116, 53, 1, 1], [44, 107, 2, 1], [44, 89, 1, 1], [98, 107, 2, 1], [116, 89, 1, 1], [80, 71, 1, 1]],
    mainCasing: 'treated_wood_casing', mainOverlays: 'multiblock_packer', frontOverlay: true
})

registerSinglePowerlessMIMachine('not_so_multi_and_not_really_a_block_packer_1009_workbench_edition', {
    itemsIn: true, itemsOut: true,
    pBar: { x: 78 + 9, y: 69, name: 'arrow' }, guiheight: 240,
    slots: { iIn: 7, iOut: 1 },
    itemSlots: [[80-18-9, 35, 1, 1], [44, 53, 2, 3], [116, 71, 1, 1] ],
    mainCasing: 'treated_wood_casing', mainOverlays: 'multiblock_packer', frontOverlay: true
})

registerSinglePowerlessMIMachine('fish_trap', {
    itemsIn: true, itemsOut: true,
    pBar: { x: 77, y: 33, name: "fish" },
    slots: { iIn: 2, iOut: 2 },
    itemSlots: [[56, 27, 1, 2], [102, 27, 1, 2]],
    mainCasing: 'chart_crate', mainOverlays: 'fish_trap', frontOverlay: true, sideOverlay:true
})
