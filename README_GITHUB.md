# Render on GitHub (no setup on your computer)

1. Create a new GitHub repository and upload everything in this folder (keep the `.github` folder).
2. Open the **Actions** tab, choose **Render short**, press **Run workflow**.
3. Pick `video` (default `06_legend_full`) and `size` (`preview` first, then `full`).
4. When it turns green, open the run and download the video under **Artifacts**. It contains the mp4, a contact sheet and `qa_report.txt`.
5. Send me the mp4 (or the QA report) and I fix whatever it flags.

Notes: a full 1080x1920 render on GitHub's free machines is slow (plan on 1-2 hours). Preview is much faster. Option `align` also produces real word timings; option `strict` fails the run if QA flags a frame.
Local: `VIDEO=06_legend_full npm run render:ci` then `npm run qa`.
