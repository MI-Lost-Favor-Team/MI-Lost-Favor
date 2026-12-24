ClientEvents.lang('en_us', event => {
    event.add('mia.tooltip.strainer.how.to.use', 'There will be text on how to use the strainer.')
    event.add('milf.text.entity.interact.part0', 'At this moment, ')
    event.add('milf.text.entity.interact.part1', ' doesn\'t want to interact with you')
    event.add('milf.text.entity.interact.part2', 'Something magical prevents you from using ')
    event.add('milf.text.block.interact.part0', 'Strange magic prevents you from using this block')
    event.add('milf.text.first_join', `Welcome to the ${MilfEffects.GRAD.MILF("MI:Lost Favor")}!`)
    event.add('milf.text.recommendation_1', `<warning>Important:</warning> if an <keyword>options.txt</keyword> file already exists before the first launch (for example, created by the launcher or left over from a previous installation), the modpack settings will not be applied. In this case, <keyword>delete</keyword> it from your <keyword>.minecraft</keyword> folder - it will be recreated with the correct settings on the next launch.`)
    event.add('milf.text.curios.already_equipped', 'You already have equipped: ')
    event.add('effect.milf.atlas_bearer', 'Atlas Bearer')
    event.add('effect.milf.atlas_bearer.description', 'The <keyword>Atlas</keyword> in your curio slot keeps the <magic>minimap</magic> and <magic>world map</magic> open. Fades as soon as the Atlas is taken off')
    event.add('effect.milf.source_attuned', 'Source Attuned')
    event.add('effect.milf.source_attuned.description', 'A diet rich in <magic>Source</magic> expands your <keyword>mana pool</keyword>. At level II it also speeds up <positive>mana regeneration</positive>')
    event.add('milf.tooltip.enchanted_book.max_level', '<magic>Max lvl</magic>:')
    event.add('milf.atlas.node.type.normal', 'Aura Node')
    event.add('milf.atlas.node.type.unstable', 'Unstable Node')
    event.add('milf.atlas.node.type.dark', 'Sinister Node')
    event.add('milf.atlas.node.type.tainted', 'Tainted Node')
    event.add('milf.atlas.node.type.hungry', 'Hungry Node')
    event.add('milf.atlas.node.type.pure', 'Pure Node')
    event.add('milf.atlas.node.modified', '%s (%s)')
    event.add('milf.atlas.node.modifier.bright', 'bright')
    event.add('milf.atlas.node.modifier.pale', 'pale')
    event.add('milf.atlas.node.modifier.fading', 'fading')
    event.add('milf.atlas.node.unknown', 'Study this node with a <keyword>Thaumometer</keyword> first')
    event.add('milf.atlas.spawner.mob', 'Mob: %s')
    addEmiInfo(event, 'atlas_marker', "Found one in the world? <keyword>RMB</keyword> on it with an <property>empty hand</property> to <magic>mark it</magic> on your <property>Atlas</property> map. <keyword>Shift + RMB</keyword> <warning>removes</warning> the mark.")
    addEmiInfo(event, 'atlas_marker.spawner', "The mark's description shows which <blood>mob</blood> this spawner summons.")
    event.add('milf.atlas.gateway', 'Gateway')
    event.add('milf.atlas.gateway.exit', 'Exit: %s')

    event.add('milf.highlight_tooltip.atlas_marker', "<keyword>RMB</keyword> to <magic>mark it</magic> on your <property>Atlas</property> map.\n<keyword>Shift + RMB</keyword> <warning>removes</warning> the mark.")


    const foodCategoryNamesEn = { fruit: 'fruit', cooked_meats: 'cooked meats', bread: 'bread' }
    Object.keys(foodCategoryNamesEn).forEach(priority => {
        Object.keys(foodCategoryNamesEn).forEach(intolerance => {
            if (priority === intolerance) return
            event.add(`milf.food.traits_rolled.${priority}.${intolerance}`, `Your body handles <positive>${foodCategoryNamesEn[priority]}</positive> better, but tolerates <warning>${foodCategoryNamesEn[intolerance]}</warning> worse`)
        })
    })
    event.add('desc.immersiveengineering.info.mineral.nether_silt', 'Strange magic prevents you from using this block')
    event.add('tooltip.source_gem', 'Obtained by placing Mixed Gem Powder in an Imbuement Chamber.')
    event.add('block.paganbless.chalice', 'Chalice')
    event.add('block.immersivepetroleum.crudeoil_fluid_block', 'Crude Oil')

    event.add('milf.stage.congratulations', `${MilfEffects.WAVE_C("Congratulations!!!")}`)
    event.add('milf.stage.something_changed', `${MilfEffects.WIGGLE("You feel like something has changed...")}`)
    event.add('milf.stage.bronze_age', `You have passed into the ${MilfEffects.GRAD.custom("Bronze Age", "#CD7F32", "#F6BA7D")}`)
    event.add('milf.stage.magic_awakens', `${MilfEffects.WIGGLE(MilfEffects.GRAD.custom("Magic awakens...", "#8E44AD", "#D7A8F0"))}`)
    event.add('milf.stage.magic_chapter', `The cauldron bubbles, and the pages of ${MilfEffects.GRAD.custom(MilfEffects.WAVE_C("Early Magic"), "#8E44AD", "#D7A8F0")} open before you`)
    event.add('milf.stage.eidolon_mobs', `You can feel a ${MilfEffects.GRAD.custom("chill run down your spine", "#2E57BE", "#2EBFD8")}`)
    event.add('milf.stage.ars_nouveau_mobs', `${MilfEffects.GRAD.custom("Little spirits", "#7FD8A6", "#C9F2D9")} have begun to ${MilfEffects.WIGGLE("peek out")} of the woods`)
    event.add('milf.stage.mythsandlegends_mobs', `Mythical creatures ${MilfEffects.GRAD.custom("can hear you", "#F00B0B", "#DA502D")} at night, be careful`)
    event.add('milf.stage.mowziesmobs_mobs', `New ${MilfEffects.GRAD.custom("dangers", "#F00B0B", "#CF0F4C")} have appeared on your path`)
    event.add('milf.stage.cataclysm_mobs', `Something ancient stirs in the ${MilfEffects.GRAD.custom("darkened depths", "#093BE0", "#3B13B3")}...`)
    event.add('milf.stage.grimoireofgaia_mobs', `The world now teems with ${MilfEffects.GRAD.custom("creatures beyond count", "#8A5CCF", "#CEBCFF")}`)
    event.add('milf.stage.tier_1_access_ore', `The mines have been blessed with ${MilfEffects.GRAD.custom("new ores", "#55A2FA", "#8DDBFF")}...`)
    event.add('milf.stage.tier_2_access_ore', 'Unlocked: iridium / platinum / titanium / tungsten / uranium ore')
    event.add('milf.stage.xaeromap', 'Unlocked: map without Atlas, radar, cave map')
    event.add('milf.how_to_seed.tooltip', 'Can be found in a bird\'s nest or bought in a market')
    event.add('milf.how_to_get_blaze_core.tooltip', 'You have a 50% chance of obtaining if you kill with the any wrench: The Black Charro, Umvuthi, Frostmaw, Ferrous Wroughtnaut, Amethyst Crab')
    event.add('milf.how_to_get_electronice_ender_core.tooltip', 'You have a 50% chance of obtaining if you kill with the wrench: Nether Gauntlet, Night Lich, Obsidilith, Void Blossom, Geburah, Chesed, Malkuth')
    event.add('milf.buy_from_goblin_and_wanderer.tooltip', 'You can buy it from a <keyword>wandering trader</keyword> or a <keyword>goblin trader</keyword>')
    event.add('milf.stage.mob_gear_gold', `Monsters have started ${MilfEffects.GRAD.custom("arming themselves", "#E4C549", "#FDE49A")}...`)
    event.add('milf.stage.mob_gear_diamond', `Monsters now wear ${MilfEffects.GRAD.custom("gleaming armor", "#2FD6D0", "#B9F8F5")} - ${MilfEffects.WIGGLE("be ready")}`)
    event.add('milf.stage.mob_gear_netherite', `${MilfEffects.GLITCH("Nothing")} holds back the ${MilfEffects.GRAD.custom("monsters of this world", "#5A1E1E", "#D4372A")} anymore`)
    event.add('milf.stage.minecraft_mobs', `You started hearing ${MilfEffects.GRAD.custom("strange noises", "#ED1A1A", "#B62651")} at night...`)
    event.add('milf.stage.early_items', `This world no longer ${MilfEffects.GLITCH("rejects")} you...`)

    event.add('milf.soul_harvest.tooltip', 'Collects <magic>soul shards</magic> from slain <keyword>undead</keyword>')

    event.add('gateways.basic/deer', "Deer Gateway")
    event.add('gateways.basic/villager', "Villager Gateway")
    event.add('gateways.tiered/haven', 'Haven Gateway')
    event.add("apotheosis", 'wave_entity.apotheosis.amethyst_crab', 'Reinforced Amethest Crab')
    event.add("apotheosis", 'wave_entity.apotheosis.ferrous_wroughtnaut', 'Reinforced Ferrous Wroughtnaut')
    event.add("apotheosis", 'wave_entity.apotheosis.black_charro', 'Reinforced Black Charro')
    event.add("apotheosis", 'wave_entity.apotheosis.mowziesmobs_umvuthi', 'Reinforced Umvuthi')
    event.add("apotheosis", 'wave_entity.apotheosis.mowziesmobs_frostmaw', 'Reinforced Frostmaw')

    event.add('rewards.gateways.loot_table.bastion_treasure', 'Bastion Treasure')

    event.add('gateways.tiered/legends', 'Gateway of Legends')
    event.add("legendary_monsters", 'wave_entity.legendary_monsters.ancient_guardian', 'Reinforced Ancient Guardian')
    event.add("legendary_monsters", 'wave_entity.legendary_monsters.dune_sentinel', 'Reinforced Dune Sentinel')
    event.add("legendary_monsters", 'wave_entity.legendary_monsters.overgrown_colossus', 'Reinforced Overgrown Colossus')
    event.add("legendary_monsters", 'wave_entity.legendary_monsters.frostbitten_golem', 'Reinforced Frostbitten Golem')
    event.add("legendary_monsters", 'wave_entity.legendary_monsters.warped_fungussus', 'Reinforced Warped Fungussus')
    event.add("legendary_monsters", 'wave_entity.legendary_monsters.skeletosaurus', 'Reinforced Skeletosaurus')
    event.add("legendary_monsters", 'wave_entity.legendary_monsters.lava_eater', 'Reinforced Lava Eater')
    event.add("legendary_monsters", 'wave_entity.legendary_monsters.withered_abomination', 'Reinforced Withered Abomination')


    const rarity = ['uncommon', 'rare', 'epic', 'mythic']
    const worlds_tier = ['frontier', 'ascent', 'summit', 'pinnacle']
    worlds_tier.forEach(worlds_tier => {
        rarity.forEach(rarity => {
            event.add("apotheosis", `advancements.apotheosis.progression.${worlds_tier}.criteria.${rarity}_legs`, `Equip ${rarity.charAt(0).toUpperCase() + rarity.slice(1)} Leggings`)
            event.add("apotheosis", `advancements.apotheosis.progression.${worlds_tier}.criteria.${rarity}_chest`, `Equip ${rarity.charAt(0).toUpperCase() + rarity.slice(1)} Chestplate`)
            event.add("apotheosis", `advancements.apotheosis.progression.${worlds_tier}.criteria.${rarity}_hand`, `Equip ${rarity.charAt(0).toUpperCase() + rarity.slice(1)} Weapon`)
            event.add("apotheosis", `advancements.apotheosis.progression.${worlds_tier}.criteria.${rarity}_helm`, `Equip ${rarity.charAt(0).toUpperCase() + rarity.slice(1)} Helmet`)
            event.add("apotheosis", `advancements.apotheosis.progression.${worlds_tier}.criteria.${rarity}_feet`, `Equip ${rarity.charAt(0).toUpperCase() + rarity.slice(1)} Boots`)
        });
    });

    event.add("apotheosis", 'advancements.apotheosis.progression.frontier.criteria.complete_haven_gate', 'Complete the Haven Gateway')

    // ascent (rare) kill criteria
    event.add("apotheosis", 'advancements.apotheosis.progression.ascent.criteria.kill_ender_dragon', 'Slay the Ender Dragon')
    event.add("apotheosis", 'advancements.apotheosis.progression.ascent.criteria.kill_wither', 'Slay the Wither')
    event.add("apotheosis", 'advancements.apotheosis.progression.ascent.criteria.kill_elder_guardian', 'Slay an Elder Guardian')
    event.add("apotheosis", 'advancements.apotheosis.progression.ascent.criteria.kill_warden', 'Slay a Warden')

    // summit (epic) kill criteria
    event.add("apotheosis", 'advancements.apotheosis.progression.summit.criteria.kill_lich', 'Slay the Night Lich')
    event.add("apotheosis", 'advancements.apotheosis.progression.summit.criteria.kill_obsidilith', 'Slay the Obsidilith')
    event.add("apotheosis", 'advancements.apotheosis.progression.summit.criteria.kill_void_blossom', 'Slay the Void Blossom')
    event.add("apotheosis", 'advancements.apotheosis.progression.summit.criteria.kill_gauntlet', 'Slay the Nether Gauntlet')
    event.add("apotheosis", 'advancements.apotheosis.progression.summit.criteria.kill_lunar_monstrosity', 'Slay the Lunar Monstrosity')
    event.add("apotheosis", 'advancements.apotheosis.progression.summit.criteria.kill_azazel_human', 'Slay The True Azazel and take the reward from its barrel')
    event.add("apotheosis", 'advancements.apotheosis.progression.summit.criteria.kill_azazel', 'Slay The Divine Chariot Azazel and take the reward from its barrel')
    event.add("apotheosis", 'advancements.apotheosis.progression.summit.criteria.complete_legends_gate', 'Complete the Gateway of Legends')
    event.add("apotheosis", 'advancements.apotheosis.progression.summit.criteria.kill_cumulonimbus', 'Slay Cumulonimbus')
    event.add("apotheosis", 'advancements.apotheosis.progression.summit.criteria.kill_chorusent', 'Slay the Chorusent')
    event.add("apotheosis", 'advancements.apotheosis.progression.summit.criteria.kill_shulker_mimic', 'Slay the Shulker Mimic')
    event.add("apotheosis", 'advancements.apotheosis.progression.summit.criteria.kill_annihilation_pursuer', 'Slay an Annihilation Pursuer')
    event.add("apotheosis", 'advancements.apotheosis.progression.summit.criteria.kill_obliterator', 'Slay The Obliterator')
    event.add("apotheosis", 'advancements.apotheosis.progression.summit.criteria.kill_possessed_paladin', 'Slay the Possessed Paladin')

    // pinnacle (mythic) kill criteria
    event.add("apotheosis", 'advancements.apotheosis.progression.pinnacle.criteria.kill_wilden_boss', 'Slay the Wilden Chimera')
    event.add("apotheosis", 'advancements.apotheosis.progression.pinnacle.criteria.kill_the_harbinger', 'Slay the Harbinger')
    event.add("apotheosis", 'advancements.apotheosis.progression.pinnacle.criteria.kill_ancient_remnant', 'Slay the Ancient Remnant')
    event.add("apotheosis", 'advancements.apotheosis.progression.pinnacle.criteria.kill_ignis', 'Slay Ignis')
    event.add("apotheosis", 'advancements.apotheosis.progression.pinnacle.criteria.kill_netherite_monstrosity', 'Slay the Netherite Monstrosity')
    event.add("apotheosis", 'advancements.apotheosis.progression.pinnacle.criteria.kill_maledictus', 'Slay Maledictus')
    event.add("apotheosis", 'advancements.apotheosis.progression.pinnacle.criteria.kill_ender_guardian', 'Slay the Ender Guardian')
    event.add("apotheosis", 'advancements.apotheosis.progression.pinnacle.criteria.kill_scylla', 'Slay Scylla')
    event.add("apotheosis", 'advancements.apotheosis.progression.pinnacle.criteria.kill_the_leviathan', 'Slay the Leviathan')
    event.add("apotheosis", 'advancements.apotheosis.progression.pinnacle.criteria.kill_geburah', 'Slay Geburah')
    event.add("apotheosis", 'advancements.apotheosis.progression.pinnacle.criteria.kill_malkuth', 'Slay Malkuth')
    event.add("apotheosis", 'advancements.apotheosis.progression.pinnacle.criteria.kill_chesed', 'Slay Chesed')
   
    event.add('milf.credit.mi_part', `${MilfEffects.GRAD.MILF('MI:LF™ Certified MI Part')}`)
    event.add('milf.credit.mi_machine', `${MilfEffects.GRAD.MILF('MI:LF™ Certified MI Machine')}`)

    event.add('milf.credit.item', `${MilfEffects.GRAD.MILF('MI:LF™ Certified Item')}`)
    event.add('milf.credit.block', `${MilfEffects.GRAD.MILF('MI:LF™ Certified Block')}`)
    event.add('milf.credit.fluid', `${MilfEffects.GRAD.MILF('MI:LF™ Certified Fluid')}`)

    event.add('milf.core_drill.y_pos', `Core Sample Drill must be placed at ${MilfEffects.GRAD.NEGATIVE('Y level -59')} to perform a perforation!`)
    event.add('milf.core_drill.sample_in_chunk', `This chunk already contains a bedrock sample for each of the valid deposits nearby!`)
    event.add('milf.core_drill.no_valid_deposits', `No ${MilfEffects.GRAD.NEGATIVE('valid deposits')} in a radius of 10 blocks!`)
    event.add('milf.core_drill.not_enough_fluid', `Not enough ${MilfEffects.GRAD.NEGATIVE('fluid')} to perform a perforation!`)
    event.add('milf.core_drill.wrong_fluid', `Wrong ${MilfEffects.GRAD.NEGATIVE('fluid')} for this type of perforation!`)


    event.add('milf.mi_tweaks.tooltip.solar_powered1', `Can run ${MilfEffects.GRAD.UPUPGRADE('%s')} recipes with ${MilfEffects.GRAD.MILF('2.5X')} efficiency`)
    event.add('milf.mi_tweaks.tooltip.solar_powered2', `Requires ${MilfEffects.GRAD.MILF('direct sunlight')} to run`)

    event.add('milf.mi_tweaks.tooltip.basic_electric1', `Can run ${MilfEffects.GRAD.UPUPGRADE('%s')} recipes with ${MilfEffects.GRAD.MILF('4X')} efficiency`)
    event.add('milf.mi_tweaks.tooltip.basic_electric2', `Requires  <item id=modern_industrialization:redstone_battery size=0.08/> and Redstone Acid to run`)

    event.add('milf.mi_tweaks.tooltip.ember_powered1', `Can run ${MilfEffects.GRAD.UPUPGRADE('%s')} recipes with ${MilfEffects.GRAD.MILF('1.5X')} efficiency`)
    event.add('milf.mi_tweaks.tooltip.ember_powered2', `Requires  <item id=embers:ember_grit size=0.08/> to run`)

    event.add('milf.mi_tweaks.tooltip.batch', `Can run ${MilfEffects.GRAD.UPUPGRADE('%s')} recipes in ${MilfEffects.GRAD.MILF('batches')}:`)
    event.add('milf.mi_tweaks.tooltip.tier_batch', `    ${MilfEffects.GRAD.MILF('%1$s')} ▶ batches of up to ${MilfEffects.GRAD.MILF('%2$s')} at ${MilfEffects.GRAD.MILF('%3$s')} the EU cost`)
    event.add('milf.mi_tweaks.tooltip.own_recipe', `Own`)

    event.add('milf.mi_condition.cd_reader', `Requires  <item id=milf:cd_reader size=0.08/> as a ${MilfEffects.GRAD.MILF("machine upgrade")}`)


    event.add('rei_categories.modern_industrialization.mi_furnace', 'Furnace')

    event.add('tag.item.milf.knives', 'Knives')
    event.add('tag.item.milf.sticks', 'Sticks')

    event.add('milf.cannot.mine.block', 'You cannot mine this block for now')
    event.add('milf.press_button', 'Hold ')
    event.add('milf.for_details', 'for more information')
    event.add('milf.trinket_unlock.locked', 'The "%s" slot is locked')
    event.add('milf.trinket_unlock.quest', 'Unlocked by the "%s" quest')
    event.add('milf.trinket_unlock.press', '[%s] - open quest')
    event.add('milf.trinket_unlock.extra', 'More slots to unlock: %s')
    event.add('milf.trinket_unlock.next', 'Next one: the "%s" quest (%s)')
    event.add('milf.trinket_unlock.not_available', ' (not available yet)')
    event.add('milf.trinket_unlock.locked_many', 'Locked slots: %s')
    event.add('milf.trinket_unlock.slot_quest', '%s: the "%s" quest (%s left)')
    event.add('milf.trinket_unlock.slot_done', '%s: all unlocked')
    event.add('milf.trinket_unlock.all_slots', '[%s] - all slots')
    event.add('milf.amber_visage.tooltip', 'Used as fuel in the transmogrification table to change the appearance of items without modifying their behavior at all')
    event.add('milf.unknown_artifact.tooltip', 'It <fade minAlpha=0.35 frequency=0.5>whispers its name</fade> in a tongue <wiggle amplitude=0.4 frequency=0.3>you do not know yet</wiggle>.')
    event.add('milf.functionalstorage_removal.tooltip', '<warning>Functional Storage</warning> will be <shake amplitude=0.3 frequency=0.17>removed</shake> in a future update. <keyword>Move your items</keyword> out in advance!')
    event.add('item.milf.unknown_artifact', 'Unidentified Artifact')
    event.add('item.milf.unknown_artifact.common', `${MilfEffects.GRAD.custom("Unidentified Artifact [Common]", "#8F8F8F", "#E6E6E6")}`)
    event.add('item.milf.unknown_artifact.epic', `${MilfEffects.GRAD.custom("Unidentified Artifact [Epic]", "#8E44AD", "#D7A8F0")}`)
    event.add('item.milf.unknown_artifact.mythic', `${MilfEffects.GRAD.custom("Unidentified Artifact [Mythic]", "#FF8C00", "#FFE066")}`)
    event.add('item.milf.unknown_artifact.meowthic', `${textAnimatorString(`Unidentified Artifact ${MilfEffects.WIGGLE("[Meowthic]")}`, "grad", { colors: "F0913A,FFE8CC,FF9EC4", frequency: 0.5 })}`)
    event.add('milf.orb_of_the_forest.tooltip', 'To apply this orb to an axe, hold the orb in your main hand and any axe in your off hand and click RMB')
    event.add('milf.money_pouch.tooltip', `Can be opened with ${MilfEffects.UP_DOWN("radial menu")} while in the curio slot`)
    event.add('milf.mi_pipe_recolor.tooltip', `You can change the type using ${MilfEffects.UP_DOWN("Chisel")}`)
    event.add('milf.curio_bag.tooltip', `Can be opened with ${MilfEffects.UP_DOWN("radial menu")} while in the hotbar or in a curio slot`)

    event.add('milf.mi_condition.quarry', `Requires %s below the quarry!`)

    event.add('milf.notification.missing_energy.fe', `Requires %s FE!`)
    event.add('milf.notification.missing_items.to_upgrade', `Requires %s to upgrade!`)
    event.add('milf.notification.missing_items.to_use', `Requires %s to use!`)

    event.add('milf.mi_upgrade_notification_1', `Requires `)
    event.add('milf.mi_upgrade_notification_2', ` to upgrade!`)

    event.add('milf.pet_rock.notification1', `Looking around...`)
    event.add('milf.pet_rock.notification2', `In search of rocks...`)
    event.add('milf.pet_rock.notification3', `Eating gravel...`)
    event.add('milf.pet_rock.notification4', `Seducing the worms...`)
    event.add('milf.pet_rock.notification5', `Petting the stones...`)

    event.add('milf.pet_rock.notification1.f', `...To find nothing`)
    event.add('milf.pet_rock.notification2.f', `...But there are none`)
    event.add('milf.pet_rock.notification3.f', `...To no avail`)
    event.add('milf.pet_rock.notification4.f', `...For them to scatter`)
    event.add('milf.pet_rock.notification5.f', `...Just for fun`)

    event.add('milf.stone_nose.ore_type', `of %s Sniffing`)

    event.add('milf.divine_mint.tooltip', `Within the walls of one's domain,
Or in a completely abstract plane,

At third bell strike will foe arise,
To wreak havoc till its demise,

The foe will feed on rival's greed,
To gain the strength beyond the need,

But those who match this power will
Receive reward far greater still.`)

    event.add('milf.ms_s_second_order.tooltip', `When diplomacy fails and foes give no ground,
The only solution is to make them less sound.`)

    event.add('milf.divine_mint.gui.possible_loot', `Possible loot:`)
    event.add('milf.divine_mint.gui.no_effect', `No effect`)
    event.add('milf.divine_mint.gui.difficulty.hard', `Hard difficulty`)
    event.add('milf.divine_mint.gui.difficulty.normal', `Normal difficulty`)

    event.add('milf.divine_coin.tooltip.loot_modifier', `Loot modifier: `)
    event.add('milf.divine_coin.tooltip.to_check_resurrection_toll', `to check ${MilfEffects.GLITCH("resurrection toll")}`)
    event.add('milf.divine_coin.gui.resurrection_toll', `Resurrection toll`)

    event.add('milf.divine_coin.error.structure_exclusive', `This boss can only be resurrected within the corresponding structure`)
    event.add('milf.divine_coin.error.spawn_conditions', `This boss can only be resurrected within the corresponding structure or in the Abstraction dimension`)

    event.add('milf.clunky_drill.horizontal', `(horizontal)`)
    event.add('milf.clunky_drill.vertical', `(vertical)`)
    event.add('milf.clunky_drill.mode', `Drill mode changed!`)

    event.add('milf.big_bulky_drill.tooltip', `Works similarly to the normal drill, but ${MilfEffects.GRAD.NEGATIVE("doesn't") } count as a shovel. The mining area is only increased if ALL of the blocks in said area are stone-like.`)
    event.add('milf.clunky_drill.tooltip', `Counts as both a ${MilfEffects.GRAD.MILF("shovel")} and a ${MilfEffects.GRAD.MILF("pickaxe")}. Hold Shift to increase ${MilfEffects.GRAD.POSITIVE("mining speed")} in exchange for the ${MilfEffects.GRAD.NEGATIVE("mining area")}. The mining area can be switched between ${MilfEffects.GRAD.MILF("horizontal")} and ${MilfEffects.GRAD.MILF("vertical")} by using Shift + mouse scroll.`)

    event.add('milf.mi_upgrader.tooltip', `RMB on the placed block with it to ${MilfEffects.GRAD.UPGRADE("upgrade")} it. Preserves ${MilfEffects.WAVE_C("all")} the content. Not consumed on use, even when used as a crafting ingredient.`)

    event.add('milf.recall_concoction.new_pos', `New recall position saved!`)

    event.add('milf.grecall_concoction.t1.tooltip', `Retrieves the content of the last grave you "intentionally" leave in this world. Only works within the same dimension and within a radius of 1000 blocks around the grave.`)
    event.add('milf.grecall_concoction.t2.tooltip', `The gnomegraded version of the Grecall Concoction! Works the same, omitting all the conditions!`)

    event.add('milf.grecall_concoction.no_grave', `No ${MilfEffects.GLITCH("suitable")} graves found!`)
    event.add('milf.grecall_concoction.wrong_dimension', `The grave's ${MilfEffects.GLITCH("dimension")} does not match the ${MilfEffects.GLITCH("dimension")} you are currently in!`)
    event.add('milf.grecall_concoction.grave_too_far', `You must be within ${MilfEffects.GLITCH("1000 blocks")} of the grave!`)

    event.add('milf.placers.notification1', `Not enough space to place ${textAnimatorString("this", "bounce")} one`)
    event.add('milf.placers.notification2', `You have to choose a ${MilfEffects.GLITCH("valid direction")} first`)
    event.add('milf.placers.notification3', `Structure has to be ${textAnimatorString("EXACTLY", "shake")} the same`)

    event.add('milf.placers.gui1', `Use any type of ${MilfEffects.BOUNCE_FULL("HAMMER")} to build structure!`)
    event.add('milf.placers.gui2', `Right click with an empty hand to preview`)
    event.add('milf.placers.gui3', ` + RMB with an empty hand to remove preview`)
    event.add('milf.empty_box.gui1', `You can still get your structure back!`)
    event.add('milf.empty_box.gui2_1', `Just `)
    event.add('milf.empty_box.gui2_2', ` + RMB with an empty hand to put it back`)
    event.add('milf.empty_box.gui3_1', `Attention, breaking this box will `)
    event.add('milf.empty_box.gui3_2', `${MilfEffects.GLITCH("DESTROY")}`)
    event.add('milf.empty_box.gui3_3', " it")

    event.add('milf.orbcraft.changes', `${MilfEffects.WAVE_C("Item altered!")}`)
    event.add('milf.orbcraft.added', `Orb energy infuses the item with `)
    event.add('milf.orbcraft.removed', `${MilfEffects.GLITCH(" REMOVED")}`)
    event.add('milf.orbcraft.orb_removed', `Orb energy cleanses the item from `)
    event.add('milf.orbcraft.absorbed', ` ${textAnimatorString("absorbed", "shake")} the strength of all the other enchantments!`)
    event.add('milf.orbcraft.destroyed', `The orb's energy overwhelms the item, ${MilfEffects.GLITCH("destroying")} it utterly!`)
    event.add('milf.orbcraft.overenchantment', `You feel ${MilfEffects.GLITCH("otherworldly")} power stemming from the item!`)
    event.add('milf.orbcraft.maxed', ` already ${MilfEffects.UP_DOWN("maxed out")}`)

    event.add('milf.orbcraft.error.type', `${MilfEffects.GLITCH("Inappropriate")} item for this type of orb!`)
    event.add('milf.orbcraft.error.no_valid', `Item has no more ${MilfEffects.GLITCH("valid")} enchantments to alter!`)
    event.add('milf.orbcraft.error.enchantments', `This item has no more ${MilfEffects.GLITCH("applicable")} enchantments!`)
    event.add('milf.orbcraft.error.offhand', `The target item has to be in your ${MilfEffects.GLITCH("offhand")}!`)

    event.add('milf.orbcraft.tooltip.transmutation_orb', `Adds up to ${MilfEffects.GRAD.UPGRADE("two")} enchantments to an item.`)
    event.add('milf.orbcraft.tooltip.regal_orb', `Adds up to ${MilfEffects.GRAD.UPUPGRADE("four")} enchantments to an item that already has at least two.`)
    event.add('milf.orbcraft.tooltip.divine_orb', `Randomly alters all enchantments, either ${MilfEffects.GRAD.POSITIVE("upgrading")} or ${MilfEffects.GRAD.NEGATIVE("downgrading")} each one. Does not affect ${MilfEffects.GRAD.UPGRADE("overenchanted")} or ${MilfEffects.GLITCH("curse-based")} enchantments.`)
    event.add('milf.orbcraft.tooltip.orb_of_regret', `Removes all but one random enchantment. That enchantment is ${MilfEffects.UP_DOWN("maximized")}. Can only be used on an item with 4 or more enchantments.`)
    event.add('milf.orbcraft.tooltip.orb_of_chance', `Either ${MilfEffects.GLITCH("destroys")} an item or ${MilfEffects.GRAD.UPGRADE("overenchants")} one of the level 3+ enchantments. Requires 10+ total levels of enchantments on an item. The chance of success is reduced for each enchantment beyond the 4th one.`)
    event.add('milf.orbcraft.tooltip.orb_of_annulment', `Removes one ${textAnimatorString("random", "shake")} enchantment from an item.`)
    event.add('milf.orbcraft.tooltip.orb_of_corruption', `Adds one ${MilfEffects.GRAD.UPGRADE("overenchanted")} enchantment to an item, along with the ${MilfEffects.GLITCH("Curse of Vanishing")}. Can only be used on an item with 4 or more enchantments that doesn't already have the ${MilfEffects.GLITCH("Curse of Vanishing")}.`)
    event.add('milf.orbcraft.tooltip.orb_of_alchemy', `Absorbs up to 4 enchantments from an item, ${MilfEffects.GLITCH("destroying")} it in the process. Using the enchanted orb on another item ${textAnimatorString("replaces", "fade")} all of that item's enchantments with the absorbed ones.`)
    event.add('milf.orbcraft.tooltip.orb_of_the_forest', `Infuses the axe item with the ${MilfEffects.GRAD.custom("Essence Of The Forest", "#1DEB6C", "#6AFFC3")}, allowing it to chop the ${MilfEffects.GRAD.POSITIVE("whole tree")} in one go in exchange for being only a ${MilfEffects.GRAD.NEGATIVE("tenth as effective")} as before. It can be applied only once, with no ability to revert downsides`)

    event.add('milf.cursed_ring_tooltip.remaining', `${MilfEffects.GRAD.UPUPGRADE("%1$s hours")} and ${MilfEffects.GRAD.UPUPGRADE("%2$s minutes")} remaining until the curse ${MilfEffects.GRAD.custom("seeps through your bones", "#712F6C", "#D93667")}`)
    event.add('milf.cursed_ring_tooltip.if_worn', `Put it on now, and ${MilfEffects.GRAD.UPUPGRADE("%1$s hours")} ${MilfEffects.GRAD.UPUPGRADE("%2$s minutes")} of curses will stand between you and ${MilfEffects.GRAD.custom("the Abyss", "#712F6C", "#D93667")}. Every hour of doubt makes it longer`)
    event.add('milf.cursed_one', `The sacrifice is complete - you are ${MilfEffects.GRAD.custom("worthy", "#712F6C", "#D93667")}`)



    event.add('desc.immersiveengineering.info.mineral.ametrine_geode', "Ametrine Geode")
    event.add('desc.immersiveengineering.info.mineral.zinkenite', "Zinkenite")
    event.add('desc.immersiveengineering.info.mineral.stannite', "Stannite")
    event.add('desc.immersiveengineering.info.mineral.brindleyite', "Brindleyite")
    event.add('desc.immersiveengineering.info.mineral.hematite', "Hematite")
    const coinInfo = {
        header: "Where to get <wiggly>coins</wiggly>:",
        loot: "- <keyword>Chests</keyword> in <curse>dungeons</curse> and on <wind>air balloons</wind>",
        fishing: "- Catch <aqua>fish</aqua> and sell it in a <named>Selling Bin</named>: the bigger and <magic>rarer</magic> the catch, the higher the price",
        bounty: "- Complete bounties on a <named>Bounty Board</named>: hand in the requested items for coins",
        goblin: "- <nature>Villagers</nature> and <nature>goblin traders</nature> buy some items for coins",
        dig_spot: "- Dig up <property>marked treasure spots</property> that sometimes appear on the ground nearby: they may hold a <positive>bundle of coins</positive>"
    }
    Object.keys(coinInfo).forEach(key => {
        addEmiInfo(event, `coins.${key}`, coinInfo[key])
        event.add(`milf.coins.${key}.tooltip`, coinInfo[key])
    })
    addEmiInfo(event, 'concrete', "Wait for the <keyword>Liquid Concrete</keyword> to set - it will harden into this block on its own over time.")
    addEmiInfo(event, 'crimson_veil_vial.blood', "The brew inside is asleep and wakes only to <blood>your own blood</blood>.")
    addEmiInfo(event, 'crimson_veil_vial.use', "Hold the vial in the off hand and a <keyword>ritual knife that has chosen its path</keyword> in the main hand, then hold RMB.")
    addEmiInfo(event, 'crimson_veil_vial.cost', "Each vial costs <blood>two hearts</blood>.")
    addEmiInfo(event, 'everburning_roots', "<fire>Roots</fire> give way to a <property>hoe</property> - it digs them out much faster than any other tool.")
    addEmiInfo(event, 'faded_tome.source', "Found in chests, by fishing and in other loot.")
    addEmiInfo(event, 'faded_tome.use', "Open it on an <named>enchanting table</named> for <property>3 lapis lazuli and 5 levels</property>, then pick one of three enchantments.")
    addEmiInfo(event, 'faded_tome.reopen', "If you close the window without choosing, you won't have to pay again.")
    addEmiInfo(event, 'faded_tome.treasure', "It never holds <curse>Mending</curse> or other treasure enchantments.")
    event.add('milf.emi_info.sealed_gear.name.epic', "Sealed Gear [Epic]")
    event.add('milf.emi_info.sealed_gear.name.mythic', "Sealed Gear [Mythic]")
    addEmiInfo(event, 'sealed_gear.source', "Found in chests and other loot. The higher your <magic>world tier</magic>, the more often.")
    addEmiInfo(event, 'sealed_gear.use', "Holds three items of the same rarity, but you can keep <warning>only one</warning>. To open it, press <keyword>RMB</keyword> and pay:")
    addEmiInfo(event, 'sealed_gear.epic', "- Epic: <property>3 Luminous Crystal Shards</property>")
    addEmiInfo(event, 'sealed_gear.mythic', "- Mythic: <property>3 Arcane Sands</property>")
    addEmiInfo(event, 'sealed_gear.salvage', "You can also leave it closed and break it down on a <named>Salvaging Table</named> for 1-2 materials of the same rarity.")
    addEmiInfo(event, 'hexerei_herb', "Wild herbs grow in <nature>swamps</nature> - regular, mangrove and <keyword>Terralith</keyword> swamps. Break the plant to take it and <property>replant</property> it at home. Once fully grown, harvest it with <keyword>RMB</keyword> - the plant stays in place and grows back. <property>Bone Meal</property> speeds up growth. Mandrake and <poison>Belladonna</poison> are also sold at the <keyword>Market</keyword>, and Mandrake sometimes turns up in <nature>Bird Nests</nature>.")
    addEmiInfo(event, 'hexerei_herb_harvest', "Harvested with <keyword>RMB</keyword> from a <property>fully grown</property> plant - Mandrake, <poison>Belladonna</poison>, Mugwort or Yellow Dock. Wild bushes <wave>hide</wave> in <nature>swamps</nature>.")
    addEmiInfo(event, 'hexerei_sage_seed', "They <warning>don't drop</warning> from grass. Look for them in <nature>Bird Nests</nature>, which <shake amplitude=0.3 frequency=0.17>occasionally</shake> fall from leaves, or buy them at the <keyword>Market</keyword>.")
    addEmiInfo(event, 'hexerei_sage', "Plant <keyword>Sage Seeds</keyword> on <property>farmland</property> and wait for them to ripen. The seeds can be found in <nature>Bird Nests</nature> or bought at the <keyword>Market</keyword>.")
    addEmiInfo(event, 'hexerei_flowering_lily_pad', "Floats on the water in <aqua>swamps</aqua>. Just break it to pick it up.")
    addEmiInfo(event, 'hexerei_willow_sapling', "Drops from <nature>Willow Leaves</nature>. Willows grow in <nature>swamps</nature>, often right by the water.")
    addEmiInfo(event, 'hexerei_witch_hazel_sapling', "Drops from <nature>Witch Hazel Leaves</nature>. Witch Hazel grows only in <keyword>Birch Forests</keyword> - <warning>not in Old Growth Birch Forests</warning>.")
    addEmiInfo(event, 'hexerei_mahogany_sapling', "Drops from <nature>Mahogany Leaves</nature>. Mahogany grows in <flame>Jungles</flame> and <flame>Bamboo Jungles</flame>.")
    addEmiInfo(event, 'paganbless_black_thorn_sapling', "Drops from <nature>Black Thorn Leaves</nature>. Black thorn trees are rare: look for low trees with <magic>silvery leaves</magic> in <nature>forests</nature> and <aqua>swamps</aqua>.")
    addEmiInfo(event, 'enchanted_sapling', "These trees <warning>don't grow</warning> in the world - they are bred through <magic>mutation</magic>. Plant an <property>oak</property>, <property>birch</property> or <property>acacia</property> sapling and surround it with <magic>mutagens</magic> within <keyword>2 blocks</keyword> in any direction: <poison>belladonna</poison>, <nature>wolfsbane</nature> or <aqua>water artichoke</aqua>. Then use <keyword>mutandis</keyword> on the sapling and wait. The more mutagens around it (up to <property>40</property> count), the <wave>faster</wave> it transforms. The result depends on the sapling: oak usually gives <flame>rowan</flame>, birch gives <keyword>hawthorn</keyword>, acacia gives <property>alder</property>, <shake amplitude=0.3 frequency=0.17>occasionally</shake> one of the other two trees. Saplings in light may grow before they mutate - keep them in the dark. Belladonna grows in <nature>swamps</nature>, wolfsbane and water artichoke seeds can be found in <nature>bird nests</nature> or bought at the <keyword>Market</keyword>. After that, saplings drop from the leaves of grown trees.")
    addEmiInfo(event, 'enchanted_tree', "These trees <warning>don't grow</warning> in the world. First get a sapling through <magic>mutation</magic> - see the sapling page for details.")


    event.add('milf.text.dim.cant_visit', `${MilfEffects.GLITCH("Some kind of magic is stopping you")}`)


    event.add("jade.theme.jade.dark_original", "Dark (original)")

    event.add("curios.identifier.tool_belt", "Tool Belt")
    event.add("curios.identifier.pocket_lamp", "Pocket lamp")
    event.add("curios.identifier.backpack", "Backpack")
    event.add("curios.identifier.atlas", "Atlas")
    event.add("curios.identifier.bundle", "Bundle")
    event.add("curios.identifier.bindingkey", "Binding Key")

    event.add('rei_categories.modern_industrialization.blast_furnace', "Steam Blast Furnace")

    event.add("rite.milf.archwood_broom", "Ritual of Formation")
    event.add("rite.milf.willow_broom", "Ritual of Formation")
    event.add("rite.milf.witch_hazel_broom", "Ritual of Formation")
    event.add("rite.milf.mahogany_broom", "Ritual of Formation")

    event.add("apotheosis", "text.apotheosis.world_tier_tutorial.2", `Press radial menu button and activate ${MilfEffects.UP_DOWN("World Tier: Haven")} to unlock it`)
    event.add("smallships", "tips.smallships.sail_toggle", `Press radial menu button and activate ${MilfEffects.UP_DOWN("Toggle Sail")} to set / furl the sail`)
    event.add("dimension.spectrum.deeper_down", `Deeper Down`)
    event.add("milf.crimson_veil_elixir.tooltip", `Drink this and ${MilfEffects.WIGGLE("sleep")} - and only in your dreams will the path open to the ${MilfEffects.GRAD.custom("Blood Wastes", "#8A0303", "#D12F0E")}, beyond the ${MilfEffects.GLITCH("crimson veil")}, where the ${MilfEffects.GRAD.custom("horrors of the dead", "#D12F0E", "#841B4C")} rest`)
    event.add('milf.crimson_veil.enter', "<blood>The Crimson Veil remembers every soul")
    event.add('dimension.milf.crimson_veil', "Crimson Veil")
    event.add('biome.milf.blood_wastes', "Blood Wastes")
    event.add('biome.milf.crimson_mangrove_swamp', "Crimson Mangrove Swamp")
    event.add('milf.cursed_drops', "This item drops from mobs only if you are under the effect of a <blood>cursed ring</blood>")

    //#region Food tweak
    event.add("milf.food.feel_bit_better", "You feel a bit better after eating something other than fruits and vegetables.")
    event.add("milf.food.poison_1", "You have eaten too many fruits and vegetables and are now poisoned!")
    event.add("milf.food.poison_2", "You feel sick after eating too many fruits and vegetables. Be careful!")
    event.add("milf.food.poison_3", "You feel a bit sick after eating too many fruits and vegetables. Try to eat something else.")
    event.add("milf.food.poison_4", "You have eaten way too many fruits and vegetables and are feeling very sick! Consider eating something else for a while.")
    event.add("milf.food.poison_5", "You have eaten an extreme amount of fruits and vegetables and are now critically poisoned! Please eat something else immediately to recover. If you continue to eat fruits or vegetables while poisoned, you may die from the poison!")
    //#region


    // esoteric reaping tooltips
    event.add('milf.esoteric_reaping.wind_nucleus', "Drops from <wind>Breeze</wind> when killed with a <keyword>Crude Scythe</keyword>")
    event.add('milf.esoteric_reaping.grim_talc', "Drops from <bone>Skeletons</bone> when killed with a <keyword>Crude Scythe</keyword>")
    event.add('milf.esoteric_reaping.astral_weave', "Drops from <soul>Phantoms</soul> when killed with a <keyword>Crude Scythe</keyword>")
    event.add('milf.esoteric_reaping.rotting_essence', "Drops from <blood>Undead</blood> when killed with a <keyword>Crude Scythe</keyword>")
    event.add('milf.esoteric_reaping.warp_flux', "Drops from <magic>Endermen</magic> when killed with a <keyword>Crude Scythe</keyword>")

    // ore_tooltips
    event.add('milf.ore_tooltip.overworld', '☀ Overworld')
    event.add('milf.ore_tooltip.nether', '⬛ Nether')
    event.add('milf.ore_tooltip.eternal_starlight', '✦ Eternal Starlight')
    event.add('milf.ore_tooltip.deeper_down', '▼ Deeper Down')
    event.add('milf.ore_tooltip.the_end', '🌌 The End')
    event.add('milf.ore_tooltip.crimson_veil', '🥀 Crimson Veil')
    event.add('milf.ore_tooltip.quarry_only', 'Can only be mined in the Electric Quarry')
    event.add('milf.ore_tooltip.silver_byproduct', 'Can be obtained as a byproduct from lead ore processing')

    // key_prompts
    event.add('milf.key_prompts.slow_down', 'Slow down')
    event.add('milf.key_prompts.villager_refresh', 'To refresh trades')
    event.add('milf.key_prompts.dismount', 'Dismount')
    event.add('milf.key_prompts.go_up', 'Go up')
    event.add('milf.key_prompts.go_down', 'Go down')
    event.add('key.hexerei.broomActivate', 'Viewing angle (F5 for work)')
    event.add('milf.key_prompts.horn', 'Enable the horn')

    // missing enchantment descriptions
    event.add('enchantment.netherexp.volley.desc', 'Increases the amount of bullets fired per shot.')
    event.add('enchantment.ars_additions.spellweave.desc', "Provides a thread slot on armor that doesn't have threads.")
    
    event.add('reward.nutritional.source_bonded', 'Source Bonded')
    event.add('nutrient.nutritional.source', 'Source')

    // thaumaturge ores are generated inside ADLODS deposits
    event.add('research.thaumaturge.ore.addendum_0', '§oAmber Ore§r<IMG>thaumaturge:textures/research/research3.png:0:128:128:128:.6</IMG>This ore does not lie on its own - it is found scattered through coal deposits, alongside lignite. When mined it drops chunks of amber.')
    event.add('research.thaumaturge.ore.addendum_1', '§oCinnabar§r<IMG>thaumaturge:textures/research/research3.png:128:128:128:128:.6</IMG>This reddish ore accompanies redstone - look for it inside redstone deposits. When smelted it produces quicksilver.')

    // milf advancements
    event.add('advancements.milf.root.title', 'Rock Bottom')
    event.add('advancements.milf.root.description', 'The only way from here is up')
    event.add('advancements.milf.open_space.title', 'Working Conditions')
    event.add('advancements.milf.open_space.description', "Build a Crafting Workspace. Ergonomics is when the stick doesn't dig into your back")
    event.add('advancements.milf.saw_nothing.title', 'I Saw Nothing')
    event.add('advancements.milf.saw_nothing.description', "Make a crafting table. How it got a metal saw in the Stone Age is anyone's guess")
    event.add('advancements.milf.snack_overflow.title', 'Snack Overflow')
    event.add('advancements.milf.snack_overflow.description', 'Make a Lunch Basket. The whole cafeteria, to go')
    event.add('advancements.milf.table_with_benefits.title', 'Table With Benefits')
    event.add('advancements.milf.table_with_benefits.description', 'Make a Crafting Station. It pulls from nearby chests and remembers your unfinished craft')
    event.add('advancements.milf.tome_raider.title', 'Tome Raider')
    event.add('advancements.milf.tome_raider.description', 'Make a Tome. All your guidebooks under one cover')
    event.add('advancements.milf.its_a_trap.title', "It's a Trap!")
    event.add('advancements.milf.its_a_trap.description', 'Make a Fish Trap. Fishing, minus the fishing')
    event.add('advancements.milf.hammer_time.title', 'Stop! Hammer Time')
    event.add('advancements.milf.hammer_time.description', "Make a Stone Anvil. Hit on time, don't look away")
    event.add('advancements.milf.stirred_not_shaken.title', 'You Spin Me Round')
    event.add('advancements.milf.stirred_not_shaken.description', 'Make a Stone Basin. Stirring is done by hand. A lot')
    event.add('advancements.milf.heavy_metal.title', 'Pot Luck')
    event.add('advancements.milf.heavy_metal.description', 'Make a Clay Crucible. The metal melts. The clay, hopefully, does not')
    event.add('advancements.milf.hot_headed.title', 'Hot-Headed')
    event.add('advancements.milf.hot_headed.description', "Make a Kiln. Yes, you can wear it. No, not while it's lit")
    event.add('advancements.milf.lumber_jacked.title', 'Hack Job')
    event.add('advancements.milf.lumber_jacked.description', 'Make an Orb of the Forest. One swing, one tree. The whole tree')
    event.add('advancements.milf.pump_it_up.title', 'Full of Hot Air')
    event.add('advancements.milf.pump_it_up.description', 'Make Pot Bellows. Jumping on them counts as work')
    event.add('advancements.milf.bronze_medal.title', 'Bronze Is Still a Medal')
    event.add('advancements.milf.bronze_medal.description', 'Make a Bronze Anvil. Four crucibles of bronze, not a drop less')
    event.add('advancements.milf.midas_who.title', 'Reverse Midas')
    event.add('advancements.milf.midas_who.description', 'Craft Hephaestus Touch. Everything you touch turns to dust')
    event.add('advancements.milf.source_alembic.title', 'Say My Source')
    event.add('advancements.milf.source_alembic.description', 'Build a Source Alembic. Purity: 99.1%')
    event.add('advancements.milf.no_pane_no_gain.title', 'No Pane, No Gain')
    event.add('advancements.milf.no_pane_no_gain.description', 'Eat a Glass Shard. Dietary fiberglass')
    event.add('advancements.milf.unhealthy_lifestyle.title', 'Unhealthy Lifestyle')
    event.add('advancements.milf.unhealthy_lifestyle.description', 'Die from a Glass Shard. Not part of a balanced diet')
    event.add('advancements.milf.needle_in_a_haystack.title', 'Needle in a Haystack')
    event.add('advancements.milf.needle_in_a_haystack.description', 'Make a Needle. Now try not to drop it')
    event.add('death.attack.milf.glass_shard', '%1$s tried to invent a seventh food group')

    event.add("milf.tome.freyr.flavor", "An <magic>ancient gift</magic> of the <keyword>god of fertility</keyword>, filling the earth with <positive>vital energy</positive>")
    event.add("milf.tome.leshy.flavor", "Even <warning>ancient giants</warning> bow before the <positive>mercy</positive> of the <keyword>forest's guardian</keyword>")
})

let MilfEffects = {
    GRAD: {
        custom(text, from, to) {
            return textAnimatorString(text, "grad", { colors: `${from.slice(1)},${to.slice(1)}`, frequency: 0.5 })
        },
        UPGRADE(text) {
            return this.custom(text, "#55A2FA", "#8DDBFF")
        },
        UPUPGRADE(text) {
            return this.custom(text, "#E4C549", "#FDE49A")
        },
        POSITIVE(text) {
            return this.custom(text, "#55E408", "#D3FFAA")
        },
        NEGATIVE(text) {
            return this.custom(text, "#E40808", "#FFAAAA")
        },
        MILF(text) {
            return this.custom(text, "#9ea5d6", "#848dcb")
        }
    },
    WAVE_C(text) {
        return textAnimatorString(text, "wave", { amplitude: 0.25, wavelength: 0.25, frequency: 0.2 })
    },
    GLITCH(text) {
        return textAnimatorString(text, "glitch")
    },
    BOUNCE_FULL(text) {
        return textAnimatorStringForEach(text, "bounce")
    },
    UP_DOWN(text) {
        return textAnimatorStringForEach(text, "wave", { amplitude: 0.5 })
    },
    WIGGLE(text) {
        return textAnimatorString(text, "wiggle", { amplitude: 0.5, frequency: 0.35 })
    }
}

function textAnimatorString(text, type, params) {
    if (params) {
        return `<${type} ${Object.entries(params).reduce((acc, [param, value]) => `${acc}${param}=${value} `, '').trim()}>${text}</${type}>`

    } else {
        return `<${type}>${text}</${type}>`
    }
}

function textAnimatorStringForEach(text, type, params) {
    let newText = ""

    for (let char of text) {
        newText += textAnimatorString(char, type, params)
    }

    return newText
}
