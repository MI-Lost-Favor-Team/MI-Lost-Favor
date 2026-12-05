function getTeamData(player){
    let team = $EmbersServerTeams.teamOf(player)
    let playerList = player.server.getPlayerList()
    /**@type {import("net.minecraft.server.level.ServerPlayer").$ServerPlayer$$Original[]}*/ let teamMembers = []
    let hasSelf = false
    team.memberIds().forEach(uuid => {
        let member = playerList.getPlayer(uuid)
        if (!member) return
        if (member.uuid.equals(player.uuid)) hasSelf = true
        teamMembers.push(member)
    })
    if (!hasSelf) teamMembers.push(player)
    return { team: team, teamMembers: teamMembers }
}
