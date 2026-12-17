# Legend of the Golden Hero: review of your render and the improvement list

Reviewed: `1000001837.mp4` (540x960, 35.9 s, preview size). Automatic QA flagged 3 frame problems and the cut rate.

## A. What I found in your video -> how it is fixed

| # | Found (time) | Why it hurts | Fix | Status |
|---|---|---|---|---|
| 1 | Black rectangle over the left half of the frame (about 35.0 s) | Camera clips through a wall or a mesh goes missing | End on the hero at street level: final keys stay 2-12 m from him, no high crane. QA now catches it automatically | Camera path changed in the files; **re-render to confirm** |
| 2 | Giant orange dome fills the screen (18.3-18.7 s) | A fireball sits on the lens | Fireballs are smaller, additive and fade out; they are also spawned away from the camera lanes | In the files; **re-render to confirm** |
| 3 | Frames 14.5-16.0 s are 53 % purple hoodie, no face or hand | His hands dropped before the "hiding" shot, so the framing target was empty | Hands stay raised (palms up, gold spark) until the enemy arrives at 15.99 s; spark shot re-aimed at the palm (z 68.45) | Done and checked (gates pass) |
| 4 | Average shot length about 0.8 s on screen (26 planned cuts plus flashes and kicks) | The reference style holds a shot 3-4.5 s with a moving camera. Cuts every 1.4 s feel frantic | Round 2 (needs your eyes): merge to about 14 shots; keep fast cuts only for the attack and the awakening | Planned |
| 5 | Preview size only (540x960) | Soft detail, captions look small | Use the **full** option in the GitHub workflow (1080x1920) | Ready |
| 6 | Word timings are estimated from pauses, not measured | Captions can be 0.1-0.3 s off on single words | Workflow option `align` runs Whisper and gives you `words_whisper.json` | Ready |

## B. What I added

1. **GitHub render package** (`.github/workflows/render.yml`): run it from the Actions tab, pick the video and size, download the mp4 under Artifacts.
2. **Automatic frame QA** (`scripts/qa_video.py`): flags black rectangles, colour domes, dark or blown-out frames and reports the average shot length, plus a contact sheet. Tested on your video: it finds items 1-3 above.
3. **Whisper word alignment** (`scripts/whisper_words.py`).
4. **Gates in CI**: the camera-inside-wall and cropped-face checks run before every render.
5. **Narration + sound mix** (`public/legend/mix.wav`): voice with music and impact hits.

## C. Next round (needs a new render from you)

- Merge shots (item 4) and give the hook a character in the first second.
- Larger captions with one yellow key word per line.
- Real Whisper timings, then re-check the lip-free caption sync.
- Final 1080x1920 render with the QA report clean.

---
# Reference pass (2026-12-16): "Bro thinks he's Son Goku" (151 s, 960x720)

Measured on the reference: 95 cuts, 1.6 s average shot (2.1 s calm, 0.9 s at the end), saturation 0.46, warm +0.10, brightness 0.43 (0.16-0.77), thick black ink outlines, huge wide-lens close-ups, one-word captions about 1.5x larger, mean loudness -16.8 dB.

| Reference trait | Our project | Change made |
|---|---|---|
| Golden-hour, warm, backlit sun, saturation 0.46 | Soft neutral daylight, sat 0.27 | New light presets `rbxgold` (street), `rbxgoldin` (his room), warm low sun, stronger bloom, richer grade |
| Thick black outlines on characters | Ink pass was OFF | Ink outline pass ON in the three new presets (`rbxgold`, `rbxgoldin`, `rbxnightink`) |
| Wide-lens, in-your-face close-ups | CU/ECU at fov 30-38 (flat) | 11 close-up keys widened to fov 56-58; gates still pass |
| Bigger bold captions | 74 px, 11 px stroke | 104 px, 15 px stroke |
| Hot, continuous sound (-16.8 dB mean) | Mix at -16.9 dB mean, -13.9 LUFS | Already matched, unchanged |
| 1.6 s shots, faster at the end | 26 shots, about 1.4 s | Kept (already in range). Awakening can still be sped up after you see it |
| Foreground objects filling the lens (bread, sleeve, book) | None | Not done yet (needs new props): next round |
| Title watermark in the hook, anime insert at the end | -- | Skipped on purpose (the anime clip is copyrighted) |

Nothing here has been seen rendered. Run the GitHub workflow (preview), then send the mp4 or `qa_report.txt`.

## Expressions pass (2026-12-16)
The reference faces are very expressive (open mouths, winks, strong brows). The hero's face now follows the story beat by beat:
hook: neutral -> sad -> worried -> sad | room: sad -> worried -> wow (he sees the spark) -> smile (a flicker of hope) -> scared | yard: scared -> wow (mother hit) -> sad -> eyes closed (sleep) for "But then..." | road: eyes closed -> worried (strain) -> angry (rising, hair) -> wow (eyes glow) -> grin (the title).
Crowd, enemy and mom keep their existing faces (laugh / scared / angry). Next round: wink and smirk for the mocking crowd, wider mouths on the shouts.
