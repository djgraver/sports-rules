// The animated examples under each common call are data: a scene lists its players, where they skate,
// how their bodies move, what the puck does, and what the viewer should notice. pose.ts turns a
// scene into joint positions for any moment, and stage.ts draws them.
//
// World axes, in metres: the goal line is z = 0 and the goal faces +z, x runs across the rink
// (0 is the middle), y is up. The centre line is z = 21.2. Angles are degrees.
// A player's own axes: +x is their left, +y up, +z the way they face. Heading 0 faces +z and
// heading 180 faces the goal.

export type Vec = readonly [number, number, number];

/** A point given in the world, or relative to part of a player. A bare Vec is relative to the player. */
export type Target = Vec | { s: "root" | "pelvis" | "chest" | "head" | "world"; v: Vec };

export type Ease = "io" | "in" | "out" | "lin";

export interface Pose {
  /** Pelvis position relative to the player's spot on the floor. */
  px?: number;
  py?: number;
  pz?: number;
  /** Pelvis lean: pitch forward, roll to the right, yaw to the left. */
  pitch?: number;
  roll?: number;
  yaw?: number;
  /** Chest relative to the pelvis: pitch forward, roll right, twist left. */
  sp?: number;
  sr?: number;
  sy?: number;
  /** Head relative to where it would naturally look. */
  hp?: number;
  hy?: number;
  hr?: number;
  /** 1 = the head moves with the chest (falls, impacts); 0 = eyes stay level. */
  limp?: number;
  /** Skating stride strength. Leave out for automatic (strides when speeding up, glides when slowing). */
  stride?: number;
  /** 1 = feet hang off the shins (falls, kneeling); 0 = wheels flat on the floor. */
  hang?: number;
  lf?: Target;
  rf?: Target;
  lfy?: number;
  rfy?: number;
  /** Stick: where the blade's heel is, and where the top hand would like to be. */
  blade?: Target;
  top?: Target;
  /** Distance between the hands on the shaft. */
  grip?: number;
  /** Which way the toe of the blade points when the stick is off the floor. */
  toe?: Vec;
  /** 1 = that hand holds the stick, 0 = it goes to lh/rh. */
  onL?: number;
  onR?: number;
  lh?: Target;
  rh?: Target;
  /** Direction the palm faces for a free hand, in the player's axes. */
  palmL?: Vec;
  palmR?: Vec;
  /** 0 open hand, 1 closed fist. */
  curlL?: number;
  curlR?: number;
  /** Heading: a number of degrees, or "v" to face the way they're moving. */
  h?: number | "v";
  /** What the eyes follow: "puck", a player's id, a point, or "ahead". */
  look?: string | Vec;
}

/** From time t the player moves towards the pose, arriving d seconds later. Later keys blend over earlier ones. */
export interface Key extends Pose {
  t: number;
  d?: number;
  e?: Ease;
  /** Library poses to apply first; the key's own values override them. */
  p?: Pose[];
}

export interface Actor {
  id: string;
  team: "orange" | "blue" | "ref";
  goalie?: boolean;
  num?: number;
  shoots?: "L" | "R";
  /** [time, x, z] waypoints. The player glides smoothly through them. */
  path: (readonly [number, number, number])[];
  /** Start and end at walking pace rather than already moving. */
  from?: "rest";
  keys: Key[];
  /** Times between which the player holds a stick. Default: always (never, for the referee). */
  stick?: { until?: number; from?: number; broken?: number };
}

/** Where something is attached: "O.blade", "O.lh", "O.rh", "O.head", ... or a fixed point. */
export type Anchor = string | Vec;

export interface PuckKey {
  t: number;
  at: Anchor;
  off?: Vec;
  /** Travel to this key through the air under gravity, rather than along the floor. */
  arc?: boolean;
}

export interface PropKey {
  t: number;
  at: Vec;
  /** Euler angles in degrees. */
  rot?: Vec;
  arc?: boolean;
}

export interface Prop {
  kind: "stick" | "blade" | "shaft";
  team: "orange" | "blue";
  from: number;
  to?: number;
  keys: PropKey[];
}

export interface Cue {
  t: number;
  to: number;
  at: Anchor;
  /** Short label drawn on the picture. */
  label: string;
  /** The full sentence listed under the picture. */
  text: string;
  side?: "l" | "r";
}

export interface Contact {
  t: number;
  at: Anchor;
  label: string;
}

export type Zone = "crease" | "privileged" | "bench" | "centre";

export interface Scene {
  title: string;
  /** What kind of outcome this example shows. */
  verdict: "penalty" | "stoppage" | "legal";
  /** Short word for the outcome, when "Penalty", "Stoppage" or "Play on" doesn't fit. */
  tag?: string;
  /** The call in one line. */
  call: string;
  /** Why, in one or two sentences. */
  why: string;
  length: number;
  actors: Actor[];
  puck?: PuckKey[];
  props?: Prop[];
  /** The goal frame moving off its pegs: offset and turn over time. */
  net?: { t: number; d: number; at: Vec; turn: number }[];
  cues: Cue[];
  contacts: Contact[];
  zones?: Zone[];
  /** Dashed line at a player's shoulder height. */
  shoulderLine?: { actor: string; t: number; to: number };
  /** On-screen counter starting at t; turns red past the limit. */
  timer?: { t: number; to: number; limit: number; label: string };
  /** Measured distance from a player to the bench. */
  benchGap?: { actor: string; t: number; to: number };
  /**
   * When the referee's arm goes up for a delayed penalty: the foul is on the team that doesn't have the
   * puck, so there's no whistle until that team controls it or the puck is frozen (Rule 6.3 B).
   */
  arm?: number;
  /** When the whistle goes, if it does. */
  whistle?: number;
  /**
   * The camera frames its subjects by itself. dir is the side it watches from (0 = up the floor
   * looking back at the goal, 90 = the bench side), up its height in degrees. Each focus entry is
   * a player's id, "puck" or a point, optionally only for a stretch of time.
   */
  cam: { dir: number; up?: number; focus: (Anchor | { at: Anchor; from?: number; to?: number })[]; near?: number };
}

export type Variations = readonly [Scene, Scene, Scene, Scene];
