global.TRINKET_UNLOCKS.forEach(reward => {
    EmbersQuestingEvents.customReward(reward.reward, event => {
        let player = event.player
        let pData = player.persistentData
        let player_name = player.profile.name
        let pDataName = player_name + "_trinket_reward_" + reward.slot + "_" + reward.reward

        if (!pData.getBoolean(pDataName)) {
            pData.putBoolean(pDataName, true)

            player.server.runCommandSilent(`/curios add ${reward.slot} ${player_name} 1`)
        }
    });
});
