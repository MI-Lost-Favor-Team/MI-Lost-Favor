const ENIGMATIC_LOOT_FIX_KEY = "milf_enigmatic_loot_fix"
const ENIGMATIC_LOOT_FIX_FLAGS = ["LootedArchitectEye", "LootedTheNecklace", "LootedHellBladeCharm", "LootedIchorBottle", "LootedVoidTome", "LootedFirstEndCityChest"]

PlayerEvents.loggedIn(event => {
    const { player } = event
    if (!player || player.persistentData.getBoolean(ENIGMATIC_LOOT_FIX_KEY)) return

    const data = $EnigmaticHandler.getPersistedData(player)
    ENIGMATIC_LOOT_FIX_FLAGS.forEach(key => data.remove(key))
    player.persistentData.putBoolean(ENIGMATIC_LOOT_FIX_KEY, true)
})
