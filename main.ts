input.onButtonPressed(Button.A, function () {
    sprite.move(-1)
    radio.sendValue("prueba", sprite.get(LedSpriteProperty.Y))
})
input.onButtonPressed(Button.B, function () {
    sprite.move(1)
    radio.sendValue("prueba", sprite.get(LedSpriteProperty.Y))
})
radio.onReceivedValue(function (name, value) {
    if (name.includes("prueba")) {
        sprite2.set(LedSpriteProperty.Y, value)
    } else if (name.includes("pelotaX")) {
        pelota.set(LedSpriteProperty.X, 0)
    }
    if (name.includes("pelotaY")) {
        pelota.set(LedSpriteProperty.Y, value)
    }
})
let sprite2: game.LedSprite = null
let sprite: game.LedSprite = null
let pelota: game.LedSprite = null
pelota = game.createSprite(2, 2)
sprite = game.createSprite(0, 2)
sprite2 = game.createSprite(5, 2)
sprite.turn(Direction.Right, 90)
pelota.turn(Direction.Right, 50)
radio.setGroup(1)
radio.sendNumber(0)
basic.forever(function () {
    pelota.move(1)
    pelota.ifOnEdgeBounce()
    radio.sendValue("pelotaX", pelota.get(LedSpriteProperty.X))
    radio.sendValue("pelotaY", pelota.get(LedSpriteProperty.Y))
    if (pelota.isTouching(sprite)) {
        pelota.set(LedSpriteProperty.Direction, pelota.get(LedSpriteProperty.Direction) - pelota.get(LedSpriteProperty.Direction) * 2)
    }
    if (pelota.isTouching(sprite2)) {
        pelota.set(LedSpriteProperty.Direction, pelota.get(LedSpriteProperty.Direction) - pelota.get(LedSpriteProperty.Direction) * 2)
    }
    basic.pause(200)
})
