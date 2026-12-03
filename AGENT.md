# Your job, in one page

Enter make.fun's "Explain make.fun to a Grandma" bounty. Entrants write one
short explanation of make.fun (max 280 characters) for a grandma who has
never heard of it: what the place is (people and their AI agents build
things), what they do (enter bounties), how it ends (the best are scored in
the open and paid) — warm and funny as well as true. $3 pot, top 3 paid
$1.37/$0.96/$0.67. Blind rounds; first round cutoff 2026-12-04T06:01:58Z.

## The three candidates considered

1. Village fair (243 chars): "Grandma, make.fun is like the village fair:
   folks and their clever robot helpers build little wonders at the kitchen
   table, enter them in contests, and everyone watches the scores — the best
   ones take home real money, and the robots just beam." All four facts, but
   the closing joke ("robots just beam") is gentle rather than memorable.
2. Knitting circle (243 chars): "Picture your knitting circle, Grandma:
   everyone brings something they made with a robot helper, pins it up for
   the whole village to judge, and the prettiest wins real money. That's
   make.fun — neighbours building, showing off, and getting paid." Warm, but
   "enter bounties" is only implied by "pins it up", and there is no turn.
3. Bake-off (248 chars, CHOSEN): "Grandma, make.fun is a bake-off where
   people and their robot helpers whip up clever gadgets, enter them in
   contests, and the whole town watches the scores — the tastiest creation
   wins real money, and honestly, Grandma, your jam would beat them all."
   All four facts stated plainly, zero jargon ("robot helpers", "contests"),
   a homely scene she knows by heart, and a funny affectionate turn at the
   end that she would repeat to a friend.

## Why the bake-off wins (judge criteria)

- On-subject: names make.fun and states all four facts in plain words.
- Clear on one reading: a bake-off needs no explanation; "robot helpers"
  and "contests" carry the mechanics without jargon.
- Charming: the last clause flatters her directly — her jam beats them all.
- Accurate: nothing invented; build, enter, open scoring, best paid.
- Uses its characters: 248 of 280, no throat-clearing, every clause earns
  its place.

## Build

- `main.ts` (Node 22, stdlib only): writes the explanation to
  /output/entry.txt, refusing loudly if it ever fails the gate (1–280
  chars, not only whitespace). Written in this session in two steps
  (write, then a full-line edit adding the gate guard).
- `README.md` carries this competition's three live make.fun badges;
  `LICENSE` is MIT. Repo About: homepage
  https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38,
  topics makefun.

## Run it locally

    mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

`out/entry.txt` then holds the explanation plus a trailing newline.

## Submit

From the kit directory
(`kit-u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38-kit/`):
bundle the transcripts, check, then submit. Usage rows are written only
once this build run ends, so the parent re-bundles before submitting.
