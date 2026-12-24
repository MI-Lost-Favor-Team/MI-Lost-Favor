const QUEST_TOME = "ars_elemental:earth_caster_tome"
const QUEST_TOME_SPELLS = {
    "Freyr's Harvest": { recipe: ["glyph_touch", "glyph_grow"], manaPercent: 5, flavor: "milf.tome.freyr.flavor" },
    "Leshy's Mercy": { recipe: ["glyph_projectile", "glyph_fell", "glyph_aoe", "glyph_aoe", "glyph_aoe", "glyph_aoe", "glyph_aoe"], manaPercent: 40, flavor: "milf.tome.leshy.flavor" },
}

const updateQuestTomes = player => {
    player.inventory.getAllItems().forEach(stack => {
        if (stack.id != QUEST_TOME) return
        const caster = $SpellCasterRegistry.from(stack)
        const spell = caster.getSpell()
        const tome = QUEST_TOME_SPELLS[String(spell.name())]
        if (!tome) return
        const recipe = new $ArrayList()
        tome.recipe.forEach(glyph => recipe.add($GlyphRegistry.getSpellPart(`ars_nouveau:${glyph}`)))
        if (spell.unsafeList().equals(recipe) && String(caster.getFlavorText()) == tome.flavor) return
        caster.setSpell(spell.setRecipe(recipe)).setFlavorText(tome.flavor).saveToStack(stack)
    })
}

PlayerEvents.loggedIn(event => updateQuestTomes(event.player))
PlayerEvents.inventoryChanged(QUEST_TOME, event => updateQuestTomes(event.player))

NativeEvents.onEvent("lowest", $SpellCostCalcEvent, event => {
    if (event.context.getCasterTool().id != QUEST_TOME) return
    const spell = event.context.getSpell()
    const tome = QUEST_TOME_SPELLS[String(spell.name())]
    if (!tome) return
    const mana = $ArsCapabilityRegistry.getMana(event.context.getUnwrappedCaster())
    if (!mana) return
    event.currentCost = Math.min(spell.getCost(), Math.ceil(mana.getMaxMana() * tome.manaPercent / 100))
})
