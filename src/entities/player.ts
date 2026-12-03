// Odpowiedzialna za player.ts = Tomasz Czarnecki
import { GameObj, KAPLAYCtx, LevelComp, PosComp, Vec2 } from "kaplay"
import { createBloodSplatter } from "../effects/BloodSplatter";
import { Context } from "../main";
const SPEED = 200
const SHIFT_SPEED_MOVEMENT_MODIFIER = 1/2;
const PUSH_SPEED = 100;
const KNIFE_DISTANCE = 100;
let suspiciousMovement = false;
export function addPlayer(context: Context) {
    const {game , map} = context
    game.setCamScale(2.5)
    const player = map.add([
        game.tile(),
        game.z(11),
        game.area(),
        game.pos(100, 100),
        game.rotate(0),
        game.anchor("center"),
        game.sprite("Panda"),
        "NonUI",
        "Player"
    ])
    game.onCollideUpdate("Player", "NPC", (_, collidedWith, collision) => {
        if (player.hidden) {
            return;
        }
        if(collision?.isBottom()) {
            player.move(0, -PUSH_SPEED)
        }
        if(collision?.isTop()) {
            player.move(0, PUSH_SPEED)
        }
        if(collision?.isLeft()) {
            player.move(PUSH_SPEED, 0)
        }
        if(collision?.isRight()) {
            player.move(-PUSH_SPEED, 0)
        }
    })

    game.onCollideUpdate("Player", "Wall", (_, collidedWith, collision) => {
        if (player.hidden) return;
        if(collision?.isBottom()) {
            player.move(0, -PUSH_SPEED)
        }
        if(collision?.isTop()) {
            player.move(0, PUSH_SPEED)
        }
        if(collision?.isLeft()) {
            player.move(PUSH_SPEED, 0)
        }
        if(collision?.isRight()) {
            player.move(-PUSH_SPEED, 0)
        }
    })

    function handleMotion() {
        if(player.is("In_Dialogue")) return;

        //player.rotateTo(player.pos.angle(game.toWorld(game.mousePos())))
        let motion = new game.Vec2(0,0)
        if(game.isKeyDown("d")) motion = motion.add(1, 0);
        if(game.isKeyDown("a")) motion = motion.add(-1, 0);
        if(game.isKeyDown("s")) motion = motion.add(0, 1);
        if(game.isKeyDown("w")) motion = motion.add(0, -1);
        
        motion = motion.unit().scale(SPEED)

        if(game.isKeyDown('shift')) motion = motion.scale(SHIFT_SPEED_MOVEMENT_MODIFIER)
        player.move(motion)
    }

    game.onUpdate(() => {
        
        const smoothing = 1 - Math.exp(-6 * game.dt());
        const targetScale = player.hidden ? 5 : 2.5;
        game.setCamScale(
            game.getCamScale().lerp(game.vec2(targetScale, targetScale), smoothing)
        );

        if (player.hidden) return;

        handleMotion()
        game.setCamPos(game.getCamPos().lerp(player.pos, 0.1))
    })
    return player
    
}
