function sendDevPenBox(player, kind, state, aabb) {
    player.sendData("milf_dev_pen_box", {
        kind: kind,
        active: state != 0,
        minX: aabb.minX,
        minY: aabb.minY,
        minZ: aabb.minZ,
        maxX: aabb.maxX,
        maxY: aabb.maxY,
        maxZ: aabb.maxZ
    })
}
