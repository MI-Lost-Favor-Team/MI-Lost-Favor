NativeEvents.onEvent("highest", $PlayerEvent$PlayerLoggedInEvent, event => {
    event.getEntity().getForgePersistentData().putBoolean("firecore_received_compendium", true)
})
