# 📈 Trading Academy for Two

A small learning site for two people learning to trade together (Indian stock market first). It includes:

- **10 lessons**: notes, an embedded YouTube video, a 3-question quiz and a practice task each
- **Progress dashboard**: completion ring, quiz accuracy and a 15-week activity calendar for each learner
- **Day streak** for each person, plus a **together streak** for days you both studied
- **Paper-trade journal** with win rate, total P&L and "followed the plan" %
- **Sync codes** to share progress with each other (there's no server or login)

## Publish on GitHub Pages (about 5 minutes)

1. Go to https://github.com/new and create a repository (for example `trading-academy`).
   - The free plan requires the repo to be **Public** for GitHub Pages.
2. Upload the files: on the new repo page, click **"uploading an existing file"** and drag in
   `index.html`, `style.css`, `app.js`, `lessons.js`, `README.md`. Click **Commit changes**.
3. Open **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**,
   pick `main` and `/ (root)`, then click **Save**.
4. After about a minute your site is live at `https://<your-username>.github.io/trading-academy/`.

## How the two of you use it

1. Each person opens the link on their own phone or laptop.
2. In **Sync & Settings**, enter both names. Each person picks **their own name** in the "Learning as" menu.
3. Study → answer the quiz → mark the lesson complete. Any activity (check-in, a quiz answer, a finished task, a journal entry) counts toward the day's streak.
4. To see each other's progress: **Sync & Settings → Copy my code**, send it to your partner, and they paste it under **Import partner's code**. Do this every evening (or every Sunday review).

Progress is saved in each browser's local storage. Clearing browser data erases it, so keep your latest sync code somewhere safe as a backup.

## Editing content

All lessons are in `lessons.js`. To change a video, replace its `id` with the part after `v=` in a YouTube link. Anyone can also swap a video from the lesson page ("Video not playing?"); that change only applies on that device.

_Educational only. Not investment advice._
