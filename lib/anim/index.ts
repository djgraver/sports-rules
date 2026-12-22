import type { Variations } from "./types.ts";
import { hooking, slashing, tripping } from "./scenarios/fouls.ts";
import { delayedPenalty, injured, tooMany } from "./scenarios/game.ts";
import { inCrease, kickedIn, onNet } from "./scenarios/goals.ts";
import { freezeOutside, holdsPuck, netOff, pastCentre } from "./scenarios/goalie.ts";
import { closedHand, coverInCrease, handPass, shotBlock } from "./scenarios/hands.ts";
import { goalieContact, hitFromBehind, puckBattle } from "./scenarios/hits.ts";
import { brokenStick, followThrough, highBat, thrownStick } from "./scenarios/sticks.ts";

/** Animated examples for the inline hockey common calls, by scenario id. */
export const ANIMATIONS: Record<string, Variations> = {
  tripping,
  hooking,
  slashing,
  "hand-batted-to-teammate": handPass,
  "closing-hand-on-puck": closedHand,
  "kicked-in-goal": kickedIn,
  "high-stick-bat": highBat,
  "high-stick-follow-through": followThrough,
  "attacker-in-crease-goal": inCrease,
  "broken-stick-keep-playing": brokenStick,
  "defender-covers-puck-in-crease": coverInCrease,
  "blocker-puck-under-pads": shotBlock,
  "goalie-freezes-outside-privileged-area": freezeOutside,
  "goalie-past-centre": pastCentre,
  "goalie-holds-three-seconds": holdsPuck,
  "contact-goalie-outside-crease": goalieContact,
  "too-many-players-change": tooMany,
  "delayed-penalty-goal": delayedPenalty,
  "goalie-knocks-net-off": netOff,
  "body-contact-puck-battle": puckBattle,
  "hit-from-behind-boards": hitFromBehind,
  "injured-player-play-on": injured,
  "puck-on-top-of-net": onNet,
  "stick-thrown-to-teammate": thrownStick,
};
