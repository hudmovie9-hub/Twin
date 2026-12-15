# Don't Beat Your Twin: Roblox "In this town..." short (version 1)

A 65-second animated story short, built with Three.js + Remotion (animated-shorts-kit v3). Style: Roblox "In this town...", matched to R6Rants (fast hard cuts, one big word at a time, floating name tags).

**The story:** In this town everyone has an evil twin that wakes on their 13th birthday. Beat it and get a superpower; lose and become a monster. Milo is the weakest kid in town. He can't fight, so he says sorry, and the twin copies him. The twist: every grown-up is a twin who won (late reflection, no reflection, Mom's caged monster). Milo is the first kid to walk out *with* his twin.

## Render it on GitHub (no install)
1. Create a new empty repository on GitHub and upload everything in this folder (drag the files in, or `git push`).
2. Open the **Actions** tab, choose **Render video**, click **Run workflow**.
   - `Preview` (540x960) is the quick check.
   - `Video` (1080x1920) is the final render. It runs 10 jobs in parallel, so allow roughly 1 to 2 hours.
3. When it finishes, open the run and download the artifact **final-video** (`final.mp4`, with voice and music).

## Render it on your own computer
Install Node.js (LTS) and ffmpeg, then:
```
npm install
npm run gates          # camera / framing checks
npm run render:preview # out/dont_beat_your_twin_preview.mp4
npm run render         # Full HD with sound
npm run studio         # live editor
```
Mac: `render.command` does the same with menus.

## What is in here
- `src/videos/05_dont_beat_your_twin/`: this story (`set.tsx` scenes, `takes.ts` camera, `timeline.ts` words and shots, `look.ts` light, `layout.ts` coordinates)
- `src/engine/kits/twin/props.tsx`: new props (mirror with crack and shatter, cake, town hall, cages, name tags, glow)
- `src/engine/chars/roblox.tsx`: new `tint: 'twin' | 'monster'`, glowing red eyes `eyeGlow`, `big`
- `public/twin/voice.mp3`: narration (ElevenLabs Adam, pitch 1.36 / speed 1.25) cut into 17 lines with music-only beats added; `bed.mp3`: looped background music
- `story/`: narration with shot names

## Known limits of version 1
- **Caption timing is approximate** (letters per word inside each sentence). To get exact timings on a computer with internet: run Whisper on `public/twin/voice.mp3` and `python3 src/engine/tools/timeline.py story/narration_with_shots.txt words.json public/twin/voice.wav src/videos/05_dont_beat_your_twin/timeline.ts`, then re-add the sub-shot times (`name_2`, `name_3`) listed in `takes.ts`.
- The background music is someone else's track ("In this town roblox background music"). Check its licence before you publish, or swap `public/twin/bed.mp3`.
- Light is mostly night for the twin scenes; the street scenes use the bright R6Rants look.

## v2 changes (from watching the v1 preview)
- "..." no longer shows as a caption word.
- "The whole town was waiting" now shows the crowd (seen from behind) with the kids in the town-hall doorway.
- Cage close-ups (price, knock, Mom) have a warm fill light so the monster reads.
- Priya is framed so she is visible as she runs past.
- Joined-hands finale: the free arms hang down instead of a T-pose.
- Workflow audio mix uses `volume=2` (works on older ffmpeg).
Not done yet: exact Whisper caption timings, shorter cuts (~0.8 s), music licence swap.

## 06 The Black Bus (v1)
Horror short, 48.9 s, slow zoom on every shot. Folder: `src/videos/06_black_bus`. Voice + dark drone bed in `public/bus/`.
Render: Actions -> "Render Black Bus" (runs on every push; or Run workflow -> Preview / Video). Download the artifact `final-video`.
Caption word timings are approximate (no Whisper model offline); the drone bed is synthesised, so there is no music licence to worry about.
