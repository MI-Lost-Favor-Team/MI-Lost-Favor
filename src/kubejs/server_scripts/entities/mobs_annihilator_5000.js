
let MOBS_TO_ANNIHILATE = new $HashSet([
    "mythsandlegends:jiangshi"
])

NativeEvents.onEvent($EntityJoinLevelEvent, event => {
    let level = event.getLevel()
    if (level.isClientSide()) return
    
    if (MOBS_TO_ANNIHILATE.contains(event.getEntity().getType())) {

        //console.log("guck thou (‾◡◝)");
        
        event.setCanceled(true)

    }

})