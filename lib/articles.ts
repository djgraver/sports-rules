// Short reads about refereeing, listed under the search box on the home screen. They're written for
// this app (the rulebook text itself lives in the data repo) and are part of the app bundle, so they
// work offline. Bodies are Markdown. Link to a rule with `#/search?q=6.4.9` and to a common call with
// `#/calls/<id>`; test/articles.test.ts checks that both exist.

export interface Article {
  id: string;
  title: string;
  /** One line under the title in the list. */
  summary: string;
  /** Sport ids this applies to; left out means every sport. */
  sports?: string[];
  body: string;
}

export const ARTICLES: Article[] = [
  {
    id: "reffing-an-amateur-league",
    title: "How to ref an amateur league",
    summary: "Handling criticism, sticking to your calls, and remembering you aren't a pro.",
    body: `
Your job is to keep people safe, keep it fair and keep the game moving. You don't need to be perfect to do that well.

## You aren't a pro, and nobody else out there is either

Professional referees train for years, work in teams and often have video. They still get calls wrong. You might be doing this after work with one other ref, or on your own.

- **You will miss things.** You can only call what you saw. If you didn't see it, say so: "I didn't have a view of that."
- **Know the common calls well.** A handful of situations make up most of your game. Learn those first and look up the odd ones afterwards.
- **Pick one thing to work on each game**, such as your positioning or a louder whistle. You'll improve faster than by trying to fix everything.
- **Ask for help.** Talk to a more experienced ref after the game about the one call that bothered you.

## Before the game

- Read any local rules. Your league's by-laws come before the rulebook.
- Agree with the other officials on who watches what, and what you'll do if you disagree.
- Introduce yourself to both captains. Keep it short, and tell both teams the same thing.

## Making a call and sticking to it

- **Whistle, signal, say it.** Blow firmly, stop, show the signal and name the offence. A clear call gets fewer arguments than a hesitant one.
- **Explain once, in one sentence.** "Your stick was in their skates" is enough. Then move on to the restart.
- **Don't change a call because someone is loud.** If shouting works once, you'll hear it all game.
- **Do change a call if you know it's wrong.** Another official may have seen something you didn't, or you may have the rule wrong. Fix it before play restarts and tell both captains why.
- **Never even it up.** A soft call against the other team doesn't repair a mistake. It gives you two bad calls and tells players you can be pushed.

If you realise later that you got one wrong, own it briefly: "I think I missed that one." Then referee the next play. Most players respect that more than an argument.

## Dealing with criticism

Some complaining comes with the job. People are puffed, they care about the result, and they saw it from a different angle. It is usually about the call and not about you.

Sort what you hear into three groups:

1. **A question.** "What was that for?" Answer it politely and briefly.
2. **Frustration.** A groan, thrown-up arms, one comment on the way past. Let it go, or give a quiet "I heard you, let's play."
3. **Abuse, or arguing that won't stop.** Anything personal, threatening or discriminatory, or someone who keeps going after you've answered. This is where you use the rules.

For everything in between, these help:

- **Stay calm and lower your voice.** Matching someone's volume makes it a contest.
- **Talk to the captain.** "Your number 7 needs to settle down, or I'll have to penalise them." Often the team sorts it out for you.
- **Warn once, clearly, then follow through.** A warning you don't act on teaches everyone to ignore the next one.
- **Give yourself space.** After a big call, move away from the group. You don't have to stand there and be argued with.
- **Don't be sarcastic, and don't touch anyone.** Both can turn a small problem into a big one.

You don't have to put up with abuse because you're a volunteer or because it's "only social". Penalise it, write it down, and report it to the league. If you ever feel unsafe, stop the game and get help from the venue or the league.

## After the game

- Write up anything serious while it's fresh: who, what was said or done, when, and what you called.
- Don't debate calls in the car park. "Happy to talk about it through the league" is a fine answer.
- Think of one call you got right and one you'd do differently. Then let the game go.
`,
  },
  {
    id: "unsportsmanlike-abuse-game-misconduct",
    title: "Unsportsmanlike, abuse of officials or game misconduct?",
    summary: "What each one means, when it applies, and how to step up from one to the next.",
    sports: ["inline-hockey"],
    body: `
These three get mixed up because they aren't the same kind of thing. The first two are **what the player did**. A game misconduct is **how big the penalty is**.

- **Unsportsmanlike conduct:** poor behaviour or arguing. Starts at a **2 minute minor**.
- **Abuse of officials:** disrespect or abusive language. A **minor or a 10 minute misconduct**, your choice. Swearing is a judgement call, covered below.
- **Game misconduct:** the player is **out for the rest of the game**, because it was serious or because they wouldn't stop.

Rule numbers here are from the Inline Hockey Australia rulebook. Tap one to read it.

## Unsportsmanlike conduct

**What it is.** The rulebook calls it conduct "contrary to the rules or spirit of the game". It sits in the same rule as disputing your calls: [Rule 6.4.9 L](#/search?q=6.4.9).

**When it applies**

- Arguing with a call after you've given your answer.
- Showing you up: big arm waving, slow sarcastic clapping.
- Taunting an opponent, or diving to win a penalty.

**What to give.** A minor penalty: 2 minutes, and the team plays short. If it comes from a coach or other team official, it's a bench minor.

**How to apply it.** This is your early step. Use it while the behaviour is still small, and it often ends there. You don't have to start here, though. The rule lets you go straight to a misconduct or game misconduct if the behaviour deserves it.

## Abuse of officials

**What it is.** Behaviour aimed at you or another official, plus a short list of specific acts. It's all in [Rule 6.4.9](#/search?q=6.4.9).

**When it applies**

- Obscene, profane or abusive language to any person or official (6.4.9 H). See **Swearing** below for how to judge it.
- Knocking the puck away from an official who is getting it (6.4.9 B).
- Banging the boards or the goal with a stick or other gear (6.4.9 C).
- Not going straight to the penalty box (6.4.9 D).
- Coming into the referee's crease while you're talking to the scorers (6.4.9 K).
- Complaining about a penalty, even by the captain ([Rule 6.4.2](#/search?q=6.4.2)).

**What to give.** Each act on that list is a **misconduct**: the player sits for 10 minutes, but a substitute comes on straight away, so the team isn't short ([Rule 6.1.4](#/search?q=6.1.4)). For other abuse you can choose a minor or a misconduct (6.4.9 A). For trouble on or near the bench, the rulebook steers you to a bench minor.

**How to apply it.** Ask who it was aimed at, and whether it was meant to abuse them or was just frustration coming out.

**If they touch you, it's a different rule.** A player who touches, holds, trips or body checks an official gets a **match penalty** ([Rule 6.4.28](#/search?q=6.4.28)). There's no smaller option.

## Game misconduct

**What it is.** The player goes to the dressing room for the rest of the game. It goes on the game report and brings an automatic one game suspension ([Rule 6.1.5](#/search?q=6.1.5)). A teammate serves any minor or major that came with it.

**When it applies**

- They keep disputing calls after a misconduct (6.4.9 L).
- It's their second misconduct of the game ([Rule 6.1.7 D](#/search?q=6.1.7)).
- They get any major penalty. A game misconduct always comes with it ([Rule 6.1.3 B](#/search?q=6.1.3)).
- They keep trying to bait an opponent into a penalty after you've warned them (6.4.9 E).
- They keep a fight going after it's broken up, or resist you doing your job (6.4.9 D).
- Someone on the bench throws something on the floor (6.4.9 I), or anyone gets in an official's way (6.4.9 J).
- Racial or discriminatory remarks, or serious obscene language or gestures ([Rule 6.4.29](#/search?q=6.4.29)).

**How to apply it.** Say it plainly, once: "That's a game misconduct. You need to leave the floor." Then go to the scorers and let the captain or coach move the player along. Don't restart until they've gone.

## Stepping up, one call at a time

1. **They ask or grumble.** Answer once. Only the captain or alternate on the floor has the right to discuss a rule with you ([Rule 3.1.2 D](#/search?q=3.1.2)).
2. **They keep going.** Minor for unsportsmanlike conduct.
3. **They still keep going, or it turns abusive.** 10 minute misconduct.
4. **They won't stop.** Game misconduct.

For a coach the ladder is shorter: bench minor, then game misconduct.

**Skip the steps when it's serious.** Threats and discriminatory remarks don't need a warning or a minor first.

## Swearing: use your discretion

There's a fair bit of swearing in most games, and most of it doesn't need a penalty. The word itself matters less than how it was used. Judge three things:

1. **Intent.** Who was it for? Swearing at themselves after a missed shot is frustration. Swearing at you or an opponent to insult or threaten them is abuse.
2. **Intensity.** Was it muttered on the way past, or screamed in someone's face?
3. **Frequency.** Was it once in the heat of the moment, or are they still going after you've spoken to them?

The more of the three you see, and the stronger they are, the bigger the penalty. As a guide:

- **Frustration, not aimed at anyone:** play on, or a quiet "watch the language".
- **Mild and aimed at someone, or it keeps happening:** a warning, then a minor.
- **Clearly meant as abuse:** 10 minute misconduct.
- **Threatening, in someone's face, or won't stop:** game misconduct.

One of the three can be enough. A single quiet threat is serious on intent alone.

**What the rulebook says.** Read strictly, it's harsher than this. Rule 6.4.9 H gives a misconduct for obscene, profane or abusive language to a person or official, and [Rule 6.4.29](#/search?q=6.4.29) gives a game misconduct for obscene or profane language. It doesn't say how to choose between them, so your judgement decides.

**Racist or discriminatory remarks are different.** Don't weigh those up. Rule 6.4.29 names them, and they're a game misconduct every time.

Whatever level you set, use the same one for both teams all game. If your league has its own language policy, follow that.

## Write it down

Game misconducts and match penalties must go on the game report ([Rule 4.2 P](#/search?q=4.2)). Note the time, the player's number and the exact words if you can. In the rulebook's discipline chart, disputing a call is at least a 1 game suspension, and verbal abuse of an official is at least 3, so what you write matters.
`,
  },
  {
    id: "spotting-penalties-and-consistency",
    title: "Spotting penalties and calling them consistently",
    summary: "Where to look, what gives a foul away, and how to keep the same standard all game.",
    sports: ["inline-hockey"],
    body: `
Most missed penalties come from looking in the wrong place, not from not knowing the rule. Most arguments come from calling something at one end and not the other.

## Get a view first

- **Look between the players.** You want to see the gap between the two of them. If one is hiding the other, move a step or two.
- **Keep moving, but be still for the call.** It's harder to judge contact while you're turning or skating hard.
- **Share the floor.** With two refs, one watches the puck and the other watches everyone else. Swap as play moves.
- **Stay with a hit for a second.** After a pass or shot, everyone's eyes follow the puck. Late hits and slashes happen right behind it.

## Watch the player defending

The puck carrier is usually trying to play. The player who has been beaten is the one likely to foul. Check three things:

1. **Stick.** Is it on the floor playing the puck, or up on a body?
2. **Hands.** Are they on their own stick, or holding someone?
3. **Feet.** Are they still skating, or have they stopped and reached? Players who stop moving their feet start hooking and tripping.

## What gives each one away

- **[Tripping](#/calls/tripping):** look at what made the player fall. A stick or leg at the skates is a trip. Losing an edge isn't.
- **[Hooking](#/calls/hooking):** the puck carrier suddenly slows, straightens up or loses a hand off their stick. Stick on stick is legal.
- **[Slashing](#/calls/slashing):** the stick swings instead of poking. A swing that misses still counts.
- **[High sticking](#/calls/high-stick-follow-through):** a head snaps back or a hand goes to the face. Look for the stick that did it.
- **[Holding](#/search?q=6.4.22):** a player can't turn or get away. Look for a free hand on a jersey or arm.
- **[Charging](#/calls/body-contact-puck-battle):** was it a lean for the puck, or a run at the player?
- **[Checking from behind](#/calls/hit-from-behind-boards):** can you read the number on the back of the player being hit? The rulebook says not to swap this for a lesser call.

The common calls have slow-motion animations of most of these. Watch each one at half speed, then at full speed, and try to call it before the marker shows.

## Check before you blow

Ask yourself two questions:

1. **Did I see the foul, or only the result?** A player lying on the floor isn't proof. Don't guess.
2. **What did it do?** Did it take away the puck, a chance or a fair battle, or put someone at risk?

Then take a breath. If the other team has the puck, you have time anyway: put your arm up and wait until the fouling team controls it ([Rule 6.3 B](#/search?q=6.3)).

The second question helps with light, accidental contact. It isn't a reason to let a clear foul go. **Always call anything dangerous**: hits from behind, contact to the head, swinging sticks, and anything after the whistle.

## Being consistent

Players can adjust to a strict ref or a relaxed one. They can't adjust to one who changes.

- **Set your standard early.** The first few minutes tell everyone what you'll allow. If a hook is a penalty in the last minute, it's a penalty in the first.
- **Same foul, same call.** It doesn't matter which team, which end, what the score is, or whether you like the player.
- **Don't count penalties.** One team can foul more than the other. Evening it up is unfair to the team playing clean.
- **Don't save up.** Letting ten things go and then calling the eleventh feels random to the player who gets it.
- **Match your partner.** Check in at the breaks: "I'm calling hands on the body. Are you?"
- **If you have to tighten up, tell people.** Tell both captains at a stoppage, then call it that way for both teams.

A quick test before a close call: *would I call this on the other team, at the other end, with the score reversed?* If yes, blow the whistle.

## Practise off the floor

- Watch a game and follow only the defenders for five minutes.
- Pick one penalty a week and read its common call before you ref.
- After each game, ask your partner for one call you matched on and one you didn't.
`,
  },
];

export const articlesFor = (sport: string) => ARTICLES.filter((a) => !a.sports || a.sports.includes(sport));
