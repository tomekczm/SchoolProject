// // Odpowiedzialna za map.ts = Dominik Michocki
import { KAPLAYCtx } from "kaplay";
import { Context } from "../main";
import { createNPC } from "../entities/npc";
import { addPlayer } from "../entities/player";
import { knife } from "../items/Knife";
import { wine } from "../items/Vine";
import { createLocker } from "../entities/locker";
import { createTable } from "../entities/table";
import { poison } from "../items/Poison";
import { createKeyhintsHandler } from "./KeyHints";
import { NpcDialogue, Response } from "../entities/NpcDialogue";
import { vampireDialogue } from "../entities/VampireDialogue";
import { NpcDefaultBehaviour } from "../entities/NpcDefaultBehaviour";

export function testMap(context: Context) {
    const {game} = context;
    //game.add([game.pos(0, 0), game.rect(game.width(), game.height()), game.color(255, 255, 255), game.layer("backgroud"), game.fixed(), "Background"]);
    game.setBackground(
        game.color(0,0,0).color
    )

    const map = game.addLevel([
        "=====================================",
        "=                                   =",
        "=                                   =",
        "=                                   =",
        "=                                   =",
        "=                                   =",
        "=                                   =",
        "=                                   =",
        "=                                   =",
        "=                                   =",
        "=                                   =",
        "=                                   =",
        "===         =========================",
        "=                                   =",
        "=                                   =",
        "=                                   =",
        "=                                   =",
        "=                                   =",
        "=                                   =",
        "=                                   =",
        "=====================================",

    ], {
        tileHeight: 32,
        tileWidth: 32,
        
        tiles: {
            " ": () => [
                game.z(-100),
                game.sprite("Wooden_Planks"),
            ],
            "=": () => [
                game.sprite("Wall"),
                game.area(),
                game.body({ isStatic: true }),
                game.tile({ isObstacle: true }),
                game.z(4),
                "Wall"
            ]
        }
    })
    context.map = map
    context.player = addPlayer(context)
    context.keyHints = createKeyhintsHandler(context)
    //context.keyHints.enableHint("Kill_Knife")
    //context.keyHints.enableHint("Talk_Npc")
    const npc1 = createNPC(context);
    npc1.setPoints([
            new game.Vec2(80, 200),
            new game.Vec2(300, 200),
            new game.Vec2(300, 80),
            new game.Vec2(80, 80),
    ])
    npc1.setOutfitToRandom()

    const npc2 = createNPC(context);
    npc2.setPoints([
        new game.Vec2(500, 200),
        new game.Vec2(800, 200),
        new game.Vec2(800, 80),
        new game.Vec2(500, 80),
    ])
    npc2.setOutfitToRandom()
    npc2.setTarget(false)
    npc2.setType("Walker")

    knife.create(context, new game.Vec2(200, 200));
    //wine.create(context, new game.Vec2(300, 200));
    poison.create(context, new game.Vec2(700, 300));
    const npc3 = createNPC(context);
    npc3.setNpcBehaviour(
        NpcDefaultBehaviour(context)
            .setPoints([
                new game.Vec2(200, 280),
                new game.Vec2(79, 375)
            ])
            .setType("Stander")
            .setReaction("Runner")
            .build()
    )

    const npc4 = createNPC(context);

    npc4.setNpcBehaviour(
        NpcDefaultBehaviour(context)
            .setPoints([
                new game.Vec2(237, 149),
                new game.Vec2(871, 149),
            ])
            .setType("Drinker")
            .setReaction("Runner")
            .build()
    )
    npc4.setOutfitToRandom()
    //npc4.create()

    const npc5 = createNPC(context);
    npc5.setIsTarget(true)
    npc5.setNpcBehaviour(
        NpcDefaultBehaviour(context)
            .setPoints([
                new game.Vec2(99, 283),
                new game.Vec2(299, 283),
            ])
            .setType("Stander")
            .setReaction("Runner")
            .build()
    )
    npc5.setSprite("NPC_anim_vampire");


    createLocker(context, new game.Vec2(50, 300));
    createTable(context, new game.Vec2(600, 300), true);


    const dialogues = ['鸿池东飞. 组算', 'I love this party!!!!!💀💀', 'Aint no party like this!!!', "Hi", "Do i know you?", "Ok", "Yon"]
    function createSimpleDialogue(idx: number) {
        const simpleDialogue = NpcDialogue(context); // properly componentized
        simpleDialogue.onDialogueStarted(() => {
            game.debug.log("aa")
            simpleDialogue.getLogger().Log(dialogues[idx])
            simpleDialogue.questionPlayer(
                Response("*End conversation*")
            )
        })
        return simpleDialogue;
    }

    npc1.setNpcDialogue(createSimpleDialogue(0))
    npc2.setNpcDialogue(createSimpleDialogue(1))
    npc3.setNpcDialogue(createSimpleDialogue(2))
    npc4.setNpcDialogue(createSimpleDialogue(3))

    npc5.setNpcDialogue(vampireDialogue(context))

    npc1.create()
    npc2.create()
    npc3.create()
    npc4.create()
    npc5.create()

    return map


}