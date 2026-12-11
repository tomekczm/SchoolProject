import { Comp, Vec2 } from "kaplay";
import { Context } from "../main";
import { NpcGameObj } from "./npc";

export interface VampireBehaviourComp extends Comp {
}

export function NpcVampireBehaviour(context: Context): VampireBehaviourComp {
  const game = context.game;

  return {
    add(this: NpcGameObj) {
      const npc = this;
      npc.frame = 1;
    },
  };
}
