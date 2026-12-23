NativeEvents.onEvent($PlayerEvent$PlayerChangedDimensionEvent, event => {
    const player = event.entity
    if (player.level.dimension != "milf:crimson_veil") return
    if (!player.getForgePersistentData().getBoolean("crimson_veil_potion_drinked")) return

    sendImmersiveMessage(
        Text.translatable("milf.crimson_veil.enter"),
        player,
        Object.assign({ vibrate: true, vibrateAmp: 0.2, vibrateFreq: 20 }, DEFAULT_MILESTONE_NOTIFICATION_STYLE),
        player.server
    )
})
