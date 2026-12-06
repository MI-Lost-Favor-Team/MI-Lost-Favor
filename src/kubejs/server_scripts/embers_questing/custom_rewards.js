const MILESTONE_QUEST_STAGES = []

Object.entries({

    "milf:milestone/codex": {
        quest: "magic_step_ii/codex",
        stages: ["eidolon_mobs"]
    },
    "milf:milestone/source_alembic": {
        quest: "magic_step_ii/source_alembic",
        stages: ["ars_nouveau_mobs"]
    },
    "milf:milestone/gate_pearl": {
        quest: "when_dungeons_arise/gate_pearl",
        stages: ["mowziesmobs_mobs", "mythsandlegends_mobs"]
    },
    "milf:milestone/world_tier_frontier": {
        quest: "when_dungeons_arise/world_tier_frontier",
        stages: ["cataclysm_mobs", "mob_gear_gold", "enderzoology_mobs", "rottencreatures_mobs", "monsterplus_mobs"]
    },
    "milf:milestone/world_tier_ascent": {
        quest: "when_dungeons_arise/world_tier_ascent",
        stages: ["grimoireofgaia_mobs", "mob_gear_iron"]
    },
    "milf:milestone/world_tier_summit": {
        quest: "when_dungeons_arise/world_tier_summit",
        stages: [ "mob_gear_diamond"]
    },
    "milf:milestone/world_tier_pinnacle": {
        quest: "when_dungeons_arise/world_tier_pinnacle",
        stages: ["mob_gear_netherite"]
    },
    "milf:milestone/steel_ingot": {
        quest: "bronze_age/steel_ingot",
        stages: ["early_items", "blast_furnace", "mythsandlegends_mobs", "royalvariations_mobs"]
    },
    "milf:milestone/forge_hammer": {
        quest: "first_steps/forge_hammer",
        stages: ["minecraft_mobs", "mob_gear_leather", "variants_and_ventures_mobs", "creeperoverhaul_mobs", "endermanoverhaul_mobs", "legendary_monsters_mobs", "darkerdepths_mobs", "friendsandfoes_mobs"],
        defaultNotificationDelay: 10.5,
        callback: (event) => {
            let player = event.player
            milfPlaySound(event, "immersiveengineering:birthday_party")

            event.player.getLevel().spawnParticles(
                "minecraft:witch",
                false,
                player.x,
                player.y,
                player.z,
                7.1, 7.1, 7.1, 
                109 * 14, 1
            )

            sendImmersiveMessageWithSubtext(
                Text.translate('milf.stage.congratulations'), 
                Text.translate('milf.stage.bronze_age'), 
                player, 
                DEFAULT_NEW_AGE_NOTIFICATION_STYLE, 
                DEFAULT_NEW_AGE_SUBTEXT_STYLE, 
                player.server
            )
        }
    },
    "milf:milestone/mixing_cauldron": {
        callback: (event) => {
            let player = event.player
            let server = player.server
            getTeamData(player).teamMembers.forEach(member => {
                sendImmersiveMessageWithSubtext(
                    Text.translate('milf.stage.magic_awakens'),
                    Text.translate('milf.stage.magic_chapter'),
                    member,
                    DEFAULT_NEW_AGE_NOTIFICATION_STYLE,
                    DEFAULT_NEW_AGE_SUBTEXT_STYLE,
                    server
                )
                server.scheduleInTicks(DEFAULT_NEW_AGE_SUBTEXT_STYLE.delay * 40, _ => member.tell(Text.translate('milf.stage.magic_chapter')))
            })
        }
    },

    //#region block restrictions

    "milf:stage/crafting_table": {
        stages: ["crafting_table"],
        silent: true
    },

    "milf:stage/furnace": {
        stages: ["furnace"],
        silent: true
    },

    "milf:stage/smooth_stone": {
        stages: ["smooth_stone"],
        silent: true
    },

    "milf:stage/stonecutter": {
        stages: ["stonecutter"],
        silent: true
    },

    "milf:stage/mixing_cauldron": {
        stages: ["mixing_cauldron"],
        silent: true
    },

    "milf:stage/farmersdelight_blocks": {
        stages: ["farmersdelight_blocks"],
        silent: true
    },

    "milf:stage/ie_blocks": {
        stages: ["ie_blocks"],
        silent: true
    },

    "milf:stage/metal_blocks": {
        stages: ["metal_blocks"],
        silent: true
    },

    "milf:stage/iron_blocks": {
        stages: ["iron_blocks"],
        silent: true
    },

    "milf:stage/everburning_roots": {
        stages: ["everburning_roots"],
        silent: true
    },

    //#endregion

    //#region ore restrictions

    "milf:stage/lead_ore": {
        stages: ["lead_ore"],
        silent: true
    },

    "milf:stage/tin_ore": {
        stages: ["tin_ore"],
        silent: true
    },

    "milf:stage/copper_ore": {
        stages: ["copper_ore"],
        silent: true
    },

    "milf:stage/iron_ore": {
        stages: ["iron_ore"],
        silent: true
    },

    "milf:stage/coal_ore": {
        stages: ["coal_ore"],
        silent: true
    },

    "milf:stage/redstone_ore": {
        stages: ["redstone_ore"],
        silent: true
    },

    "milf:stage/lapis_ore": {
        stages: ["lapis_ore"],
        silent: true
    },

    "milf:stage/gold_ore": {
        stages: ["gold_ore"],
        silent: true
    },

    "milf:stage/quartz_ore": {
        stages: ["quartz_ore"],
        silent: true
    },

    "milf:stage/salt_ore": {
        stages: ["salt_ore"],
        silent: true
    },

    "milf:stage/emerald_ore": {
        stages: ["emerald_ore"],
        silent: true
    },

    "milf:stage/diamond_ore": {
        quest: "bronze_age/quest_4",
        stages: ["diamond_ore", "diamond_tools"],
        silent: true
    },

    "milf:stage/nickel_ore": {
        stages: ["nickel_ore"],
        silent: true
    },

    "milf:stage/nether_quartz_ore": {
        stages: ["nether_quartz_ore"],
        silent: true
    },

    "milf:stage/antimony_ore": {
        stages: ["antimony_ore"],
        silent: true
    },

    "milf:stage/ancient_debris_ore": {
        stages: ["ancient_debris_ore"],
        silent: true
    },

    "milf:stage/bauxite_ore": {
        stages: ["bauxite_ore"],
        silent: true
    },

    "milf:stage/uranium_ore": {
        stages: ["uranium_ore"],
        silent: true
    },

    "milf:stage/monazite_ore": {
        stages: ["monazite_ore"],
        silent: true
    },

    "milf:stage/wip_ores": {
        stages: ["monazite_ore", "titanium_ore", "platinum_ore", "tungsten_ore", "iridium_ore"],
        silent: true
    },

    // "milf:stage/titanium_ore": {
    //     stages: ["titanium_ore"]
    // },

    // "milf:stage/platinum_ore": {
    //     stages: ["platinum_ore"]
    // },

    // "milf:stage/tungsten_ore": {
    //     stages: ["tungsten_ore"]
    // },

    // "milf:stage/iridium_ore": {
    //     stages: ["iridium_ore"]
    // },

    //#endregion

    //#region item restrictions

    "milf:stage/iron_items_1": {
        stages: ["iron_items_1"],
        silent: true
    },

    //#endregion

    //#region what?

    "milf:stage/iron_anvil": {
        stages: ["iron_items_2","goblin_traders_mobs"],
        silent: true
    },

    "milf:stage/iron_ingot_loot": {
        stages: [ "enigmaticlegacyplus_everywhere", "relics_everywhere"],
        silent: true
    },

    "milf:stage/armor_steel": {
        quest: "bronze_age/armor_steel_helmet",
        stages: ["diamond_armor"],
        silent: true
    },

    "milf:stage/diamond_helmet": {
        stages: ["diamond_tools_and_armors_everywhere", "simplyswords_swords_everywhere"],
        silent: true
    },

    "milf:stage/apothic_enchanting_table": {
        stages: ["enchanted_book_everywhere"],
        silent: true
    },

    "milf:stage/bronze_plate": {
        stages: ["gems_everywhere"],
        silent: true
    },

    "milf:stage/netherite_loot": {
        stages: ["netherite_tools_and_armors_everywhere", "netherite_scrap_everywhere"],
        silent: true
    },

    "milf:stage/gate_pearl": {
        stages: ["simplyswords_uniques_swords_everywhere", "any_tools_and_armors_everywhere"],
        silent: true
    },

    "milf:stage/flint_and_steel": {
        stages: ["the_nether_access"],
        silent: true
    },

    "milf:stage/portal_block": {
        stages: ["void_access"],
        silent: true
    },

    "milf:stage/deeper_down_access": {
        stages: ["deeper_down_access"],
        silent: true
    },

    "milf:stage/the_end": {
        stages: ["the_end_access"],
        silent: true
    },

    "milf:stage/crimson_veil_elixir": {
        stages: ["crimson_veil_accses"],
        silent: true
    },

    "milf:stage/augmenting_table": {
        stages: ["apotheosis_augmenting_table"],
        silent: true
    },

    "milf:stage/reforging_table": {
        stages: ["apotheosis_reforging_table"],
        silent: true
    },

    "milf:stage/simple_reforging_table": {
        stages: ["apotheosis_simple_reforging_table"],
        silent: true
    },

    "milf:stage/enchantment_library": {
        stages: ["apothic_enchanting_library"],
        silent: true
    },

    "milf:stage/occult_ender_lead": {
        stages: ["apothic_enchanting_occult_ender_lead"],
        silent: true
    },

    "milf:radial/xaeromap": {
        stages: ["xaeromap"],
        silent: true
    },

    "milf:stage/salis_mundus": {
        stages: ["thaumaturge_mobs"],
        silent: true
    }

    //#endregion

}).forEach(([questId, data]) => {

    let { stages, callback, defaultNotificationDelay, silent } = data

    if (data.quest && stages) MILESTONE_QUEST_STAGES.push({ quest: data.quest, stages: stages })

    EmbersQuestingEvents.customReward(questId, event => {
        if (stages) {
            let player = event.player
            addStagesToPlayer(player, stages)
            if (!silent) {
                if (defaultNotificationDelay) {
                    player.server.scheduleInTicks(defaultNotificationDelay * 20 | 0, _ => defaultMilestoneNotification(player, stages[0]))
                } else {
                    defaultMilestoneNotification(player, stages[0])
                }
            }
        }

        if(callback) callback(event)
    })
})

// simple_stage_rewards.forEach(entry => {
//     EmbersQuestingEvents.customReward(entry.id, event => {
//         addStagesToPlayer(event.player, entry.stage)
//     })
// })

PlayerEvents.loggedIn(event => {
    let player = event.player
    player.server.scheduleInTicks(40, _ => restoreMilestoneStages(player))
})

function restoreMilestoneStages(player) {
    let missing = []
    MILESTONE_QUEST_STAGES
        .filter(entry => EmbersQuesting.isCompleted(player, entry.quest))
        .forEach(entry => entry.stages
            .filter(stage => !AStages.playerHasStage(player, stage) && missing.indexOf(stage) == -1)
            .forEach(stage => missing.push(stage)))
    if (missing.length == 0) return
    missing.forEach(stage => AStages.addStageToPlayer(player, stage, false, false, false))
    console.info(`Restored milestone stages for ${player.username}: ${missing.join(", ")}`)
}

function defaultMilestoneNotification(player, stage) {
    let server = player.server
    let { teamMembers } = getTeamData(player)
    teamMembers.forEach(member => {
        sendImmersiveMessageWithSubtext(Text.translate('milf.stage.something_changed'), Text.translate(`milf.stage.${stage}`), member, DEFAULT_MILESTONE_NOTIFICATION_STYLE, DEFAULT_MILESTONE_SUBTEXT_STYLE, server)
        server.scheduleInTicks(DEFAULT_MILESTONE_SUBTEXT_STYLE.delay * 20, _ => {
            server.runCommandSilent(`/playsound immersiveengineering:spark ambient ${member.profile.name} ${member.x} ${member.y} ${member.z}`)
            member.tell(Text.translate(`milf.stage.${stage}`))
        })
    })
}

function addStagesToPlayer(player, stages) {
    stages = Array.isArray(stages) ? stages : [stages]
    for (const stage of stages) {
        AStages.addStageToPlayer(stage, player)
    }
}
