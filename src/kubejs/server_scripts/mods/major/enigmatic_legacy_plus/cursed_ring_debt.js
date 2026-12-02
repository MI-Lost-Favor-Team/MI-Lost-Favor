const CURSE_DEBT = {
    coefficient: 25,
    capHours: 150,
    ratio: 199,
    interval: 40,
    ticksPerHour: 72000,
    storageKey: "milf_curse_debt"
}

const cursedRingDebtTarget = rawTicks => {
    let penaltyHours = Math.min(CURSE_DEBT.capHours, CURSE_DEBT.coefficient * Math.sqrt(rawTicks / CURSE_DEBT.ticksPerHour))
    let debtTicks = Math.floor(penaltyHours * CURSE_DEBT.ticksPerHour / CURSE_DEBT.ratio)
    return Math.min(rawTicks, debtTicks)
}

PlayerEvents.tick(event => {
    let { player, server } = event
    if (player.tickCount % CURSE_DEBT.interval != 0) return

    let data = player.getData($EnigmaticAttachments.ENIGMATIC_DATA)
    let current = Number(data.getTimeWithoutCurses())

    let storage = server.persistentData.getCompound(CURSE_DEBT.storageKey)
    let uuid = String(player.uuid)
    let entry = storage.getCompound(uuid)

    let last = Number(entry.getLong("last"))
    let raw = current
    if (entry.contains("raw") && current >= last) raw = Number(entry.getLong("raw")) + (current - last)

    let target = cursedRingDebtTarget(raw)
    if (target != current) data.setTimeWithoutCurses(target)

    entry.putLong("raw", raw)
    entry.putLong("last", target)
    storage.put(uuid, entry)
    server.persistentData.put(CURSE_DEBT.storageKey, storage)
})
