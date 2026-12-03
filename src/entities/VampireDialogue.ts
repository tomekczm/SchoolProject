import { Inventory } from "../interface/Inventory";
import { wine } from "../items/Vine";
import { Context } from "../main";
import { NpcDialogue, Response } from "./NpcDialogue";

export function vampireDialogue(context: Context) {
        const dialogue = NpcDialogue(context);
        const game = context.game;

        let postFirstDialogue = false
        async function onAreYouAVampireChoosen() {
            await game.wait(2)
            const logger = dialogue.getLogger();
            logger.ImportantMessage("Comeon how did you know!!!")
            await game.wait(5)
            logger.ImportantMessage("My secret, out like this!!!!!")
            await game.wait(5)
            logger.ImportantMessage("Oi vey, i guess like my sunscreen really shows!!!")
            await game.wait(5)
            logger.ImportantMessage("Count Dakula Farquad the II was right once again...")
            await game.wait(5)
            logger.ImportantMessage("Since you know my dark dark sicret....")
            await game.wait(5)
            logger.ImportantMessage("You know sicret, as in sick and secret")
            await game.wait(5)
            logger.ImportantMessage("If you find any blood around here, tell me.")
            await game.wait(5)
            logger.ImportantMessage("If you do so, i might give you a favour")
            await game.wait(2)
            logger.ImportantMessage("over at my dad's mantion in Romania.")
            postFirstDialogue = true;
            dialogue.questionPlayer(
                Response("Alright cro 💀☠️☠️")
            )
            return false
        }

        async function responseToWeirdLook() {
            const logger = dialogue.getLogger();
            await game.wait(2)
            logger.ImportantMessage("Yea i have to slother my face in sunscreen")
            await game.wait(5)
            logger.ImportantMessage("Im not from this region, sun here is intense!")
            await game.wait(2)
            logger.ImportantMessage("And the lamps here are intensive too!")
            await game.wait(2)
            logger.ImportantMessage("Y'know matey, cultural differences...")
            return true;
        }

        async function onWhoAreYouChoosen() {
            const logger = dialogue.getLogger();
            logger.ImportantMessage("Im Count Dracula Farquad the III")
            await game.wait(3)
            logger.ImportantMessage("Son of the Emperor of Romania Ilian the Dracula Farquad the II")
            await game.wait(2)
            dialogue.questionPlayer(
                Response("Oh wo we wo you are a vampire!!?!?!?!?").onChoosen(onAreYouAVampireChoosen)
            )
        }

        dialogue.onDialogueStarted(() => {
            const logger = dialogue.getLogger();
            if(!postFirstDialogue) {
                dialogue.getLogger().ImportantMessage("Hey...")
                dialogue.questionPlayer(
                    Response("*End conversation*").onChoosen(() => {
                        dialogue.getLogger().ImportantMessage("Rude :/")
                        return true;
                    }),
                    Response("Who are you").onChoosen(() => {
                        onWhoAreYouChoosen();
                        return false;
                    }),
                    Response("You look weird").onChoosen(() => {
                        return responseToWeirdLook();
                    }),
                )
            } else {
                
                dialogue.getLogger().ImportantMessage("Got blood?")
                dialogue.questionPlayer(
                    context.inventory.isEquipped(wine) ? Response("Drink this") : undefined,
                    Response("No").onChoosen(() => {
                        dialogue.getLogger().ImportantMessage("Come on im getting hungary!!")
                        return true;
                    })
                )
            }
        })
        return dialogue
    }