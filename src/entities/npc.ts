// Odpowiedzialna za npc.ts = Elżbieta Bezulska
// jezeli jest cos w type script to tomek to robil yoyoyo

import { AgentComp, AreaComp, ColorComp, Comp, Game, GameObj, KAPLAYCtx, PosComp, SpriteComp, TimerComp, Vec2 } from "kaplay";
import { createBloodPool } from "../effects/BloodPool";
import { createBloodSplatter } from "../effects/BloodSplatter";
import { spawnDeadNpc } from "./deadNpc";
import { Context } from "../main";
import { onTargetKilled, setTargetForGame } from "./target";
import { NpcDialogue, NpcDialogueComp } from "./NpcDialogue";
import { NpcBehaviourComp, NpcDefaultBehaviour } from "./NpcDefaultBehaviour";


export type NpcOutfit = (string | null)[];
export type NpcType = "Walker" | "Stander" | "Drinker";

export const alreadyCreatedOutfits: NpcOutfit[] = [];
export type NpcGameObj = GameObj<
  | NpcDialogueComp
  | AreaComp
  | NpcBehaviourComp
  | SpriteComp
  | TimerComp
  | AgentComp
  | PosComp
  | ColorComp
>;

export const ACCESSORIUMS = [
    ["beanie"],
    ["mustache"]
]

// Tomasz
export function dressUpNpc(ctx: Context, npc: GameObj<SpriteComp>, outfit: NpcOutfit) {
    const decorationInst: GameObj<SpriteComp>[] = []
    const game = ctx.game;
    for (const clothe of outfit) {
        if (clothe === null) continue;
        decorationInst.push(npc.add([
            game.sprite(clothe),
            game.anchor("center")
        ]))
    }
    return decorationInst;
}

export function createNPC(context: Context) {


    let customNpcDialogueComponent: undefined | NpcDialogueComp;
    let behaviourNpcComponent: undefined | Comp;
    const { game } = context
    let outfit: (string | null)[] = [];

    function generateOutfit(): NpcOutfit {
        const possibleOutfits = ACCESSORIUMS.reduce<NpcOutfit[]>(
            (outfits, accessories) =>
                outfits.flatMap((outfit) =>
                    [null, ...accessories].map((accessory) => [...outfit, accessory])
                ),
            [[]]
        );

        const unusedOutfits = possibleOutfits.filter(
            (candidate) =>
                !alreadyCreatedOutfits.some(
                    (past) =>
                        past.length === candidate.length &&
                        past.every((item, index) => item === candidate[index])
                )
        );

        const choices = unusedOutfits.length > 0 ? unusedOutfits : possibleOutfits;
        const outfit = choices[game.randi(0, choices.length)];

        alreadyCreatedOutfits.push(outfit);
        return outfit;
    }

    let spriteName = "NPC_anim";
    let startPos = game.vec2(0,0);
    let isTarget = false;

    function setSprite(newSprite: string) {
        spriteName = newSprite
    }

    function setNpcDialogue(newDialogueComp: NpcDialogueComp) {
        customNpcDialogueComponent = newDialogueComp;
    }

    function setIsTarget(newIsTarget: boolean) {
        isTarget = newIsTarget;
    }

    function setNpcBehaviour(newNpcBehaviourComp: Comp) {
        behaviourNpcComponent = newNpcBehaviourComp;
    }

    function setSpawnLocation(newStartPos: Vec2) {
        startPos = newStartPos;
    }

    //tworzenie npc
    function create() {
        const npcDialogueComponent = customNpcDialogueComponent || NpcDialogue(context)
        const behaviourNpcComponentSelected = behaviourNpcComponent || NpcDefaultBehaviour(context).build();

        const npc = context.map.add([
            game.pos(startPos),
            game.timer(),
            game.area({
                scale: 0.5,
                collisionIgnore: ["NPC"]
            }),
            game.body(),
            game.area(),
            game.color(),
            game.anchor("center"),
            game.sprite(spriteName),
            behaviourNpcComponentSelected,
            npcDialogueComponent,
            game.z(10),
            game.tile(),
            game.agent({
                speed: speedNpc,
                allowDiagonals: false,
            }),
            "NonUI",
            "NPC",
        ]) as NpcGameObj

        npc.onHover(() => context.player.trigger("NpcHovered", npc))
        npc.onHoverEnd(() => context.player.trigger("NpcHoveredEnd", npc))
        //tomek nie badz zly D;
        dressUpNpc(context, npc, outfit);
        if (isTarget) setTargetForGame(context, npc, outfit)

        npc.on("Killed", () => { // Dodane przez Tomasz Czarnecki
            spawnDeadNpc(
                context,
                npc.pos,
                outfit
            )
            if (isTarget) onTargetKilled(npc)
            if (isTarget === true) {
                context.logger.ImportantMessage("Target killed");
            } else {
                context.logger.ImportantMessage("Non-Target Killed");
            }
            npc.destroy()
        })

        //kolor czerwony na npc jak mozna go zabic yoyoyoyoyoyyoyo
        npc.onUpdate(() => {
            ifTargetedBounceColor()
        })

        function ifTargetedBounceColor() {
            if (npc.is("Focused")) { // Dodane przez Tomasz Czarnecki
                const ANIMATION_SPEED = 2;
                const factor = (Math.sin(game.time() * ANIMATION_SPEED) + 1) / 2
                npc.color = new game.Color(255, 255 / 2, 255 / 2).lerp(
                    new game.Color(255, 0, 0),
                    factor
                );
            } else {
                npc.color = game.Color.fromHex("#ffffff");
            }
        }


        //npc.getLogger();
        return npc
    }

    function setOutfitToRandom() {
        outfit = generateOutfit()
    }


    const speedNpc = 200;
    return {
        setOutfitToRandom,
        create,
        setNpcDialogue,
        setSprite,
        setNpcBehaviour,
        setSpawnLocation,
        setIsTarget
    };
    // dodajemy wampira ktory wyssa kfrew zabbije targeta, bedzie target vampir ktory musi wypic wino z cozsnkiem by umrzec
}
