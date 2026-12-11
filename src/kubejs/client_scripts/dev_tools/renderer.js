let devPenBoxes = {}

NetworkEvents.dataReceived("milf_dev_pen_box", event => {
    let data = event.data
    let kind = data.getString("kind")
    if (!data.getBoolean("active")) {
        delete devPenBoxes[kind]
        return
    }
    devPenBoxes[kind] = new $AABB(
        data.getDouble("minX"), data.getDouble("minY"), data.getDouble("minZ"),
        data.getDouble("maxX"), data.getDouble("maxY"), data.getDouble("maxZ")
    )
})

NativeEvents.onEvent($RenderLevelStageEvent, event => {
    if (event.getStage() != $Stage.AFTER_TRIPWIRE_BLOCKS) return
    let nbtBox = devPenBoxes.nbt
    let devBox = devPenBoxes.dev
    if (!nbtBox && !devBox) return

    let camera = Client.gameRenderer.getMainCamera().getPosition()
    let posestack = event.getPoseStack()
    posestack.pushPose()
    posestack.translate(-camera.x(), -camera.y(), -camera.z())
    if (nbtBox) {
        let vertexConsumer1 = Client.renderBuffers().bufferSource().getBuffer($RenderType.lines())
        event.levelRenderer.renderLineBox(posestack, vertexConsumer1, nbtBox, 0.2, 1, 0.5, 100)
    }
    if (devBox) {
        let vertexConsumer2 = Client.renderBuffers().bufferSource().getBuffer($RenderType.lines())
        event.levelRenderer.renderLineBox(posestack, vertexConsumer2, devBox, 1, 0.2, 0.2, 100)
    }
    posestack.popPose()
})
