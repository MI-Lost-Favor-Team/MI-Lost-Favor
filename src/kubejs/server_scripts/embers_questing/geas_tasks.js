const dreadfulGeasa = ['sanguine_curse', 'umbral_curse', 'lunar_curse', 'lycan_curse', 'oath_of_the_monster_hunter']

const malumGeasa = [
    'authority_of_the_gleeful_target', 'authority_of_the_inverted_heart',
    'oath_of_the_overburdened_mind', 'oath_of_the_overeager_fist', 'oath_of_the_overkeen_eye',
    'oath_of_the_undiscerned_maw', 'oath_of_unmakers_disdain', 'oath_of_unsighted_resistance',
    'pact_of_combustion', 'pact_of_contentedness', 'pact_of_defiance', 'pact_of_patience_repaid',
    'pact_of_reciprocation', 'pact_of_rune_exploitation', 'pact_of_self_care', 'pact_of_the_arcanaphage',
    'pact_of_the_berserker', 'pact_of_the_blastweaver', 'pact_of_the_cloudskipper', 'pact_of_the_continuing_shot',
    'pact_of_the_fortress', 'pact_of_the_high_priest', 'pact_of_the_lifeweaver', 'pact_of_the_lone_druid',
    'pact_of_the_parasite', 'pact_of_the_profane_ascetic', 'pact_of_the_profane_glutton', 'pact_of_the_prospector',
    'pact_of_the_reaper', 'pact_of_the_shattering_addict', 'pact_of_the_shield', 'pact_of_the_skybreaker',
    'pact_of_the_warlock', 'pact_of_the_windswept', 'pact_of_tidal_affinity', 'pact_of_wyrd_reconstruction',
]

const geasTasks = {}
dreadfulGeasa.forEach(name => {
    geasTasks['dreadful_curses:' + name] = { task: 'milf:geas/' + name, quest: 'magic_step_iii/' + name }
})
malumGeasa.forEach(name => {
    geasTasks['malum:' + name] = { task: 'milf:geas/' + name, quest: 'magic_step_ii/' + name }
})

PlayerEvents.tick(event => {
    const { player } = event
    if (player.tickCount % 40 != 0) return

    $GeasEffectHandler.getGeasEffects(player).forEach(effect => {
        let entry = geasTasks[String(effect.type.getRegistryName())]
        if (entry && !EmbersQuesting.isCompleted(player, entry.quest)) EmbersQuesting.progress(player, entry.task, 1)
    })
})
