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
