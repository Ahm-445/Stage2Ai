# Stage 2 study site

A study site for the KAUST Academy Stage 2 exam on 14 January 2027: a daily plan, Andrew Ng's videos next to the notes, interactive labs, past questions and three full exams.

Plain HTML, CSS and JavaScript, with no build step and no accounts. Progress is saved in each person's browser. Optional device sync uses a Neon database.

## Open it on your computer

YouTube videos do not play when you double-click `index.html`. Start a small server in this folder instead:

    python3 -m http.server 8000

Then open http://localhost:8000

## Put it online with GitHub Pages

The site is published from the `main` branch: in the repository, **Settings**, then **Pages**, then **Deploy from a branch**, `main`, `/ (root)`.

Address: https://ahm-445.github.io/Stage2Ai/

Every push to `main` updates the site after a minute or two. Anyone with the link can open it. Search engines are asked not to list it. The empty `.nojekyll` file tells GitHub to publish the files as they are.

## Device sync

`js/sync.js` talks to Neon with a private sync code. To set up a new database: turn on Neon Auth and the Data API, run `setup/neon-sync.sql` in the SQL Editor, press "Refresh schema cache" on the Data API page, and put the two public URLs in `js/sync.js`. Add the site's address to the trusted domains in Neon Auth.

Never put a connection string or password in this repository.

## Change the content

| To change | Edit |
|---|---|
| Videos, notes and order of the days | `data/plan.js` |
| Labs and KAUST exercises | `data/labs.js` |
| Past questions | `data/bank/` (same files as Study Question Bank, Stage 2) |
| Practical exams 1 to 3 | `data/practical-exams.js` |

**Add a video.** In `data/plan.js`, replace `null` with `{ yt: "VIDEO_ID", d: "12:30" }`. For SVM, look for `"Support vector machines"`.

**Notes.** The pages of Samar's notes are pictures in `notes/ml/`, and `"ml:55"` means page 55. The updated KAUST slides are in `notes/d1/` to `notes/d4/` (`"d1:31"` = Day 1, page 31). The KAUST day summaries are in `notes/s1/` to `notes/s4/`.

**One-time message.** `news` in `data/plan.js` is shown once to people who already started. Change its `id` to show a new one.

Lesson, question and lab ids must not change: progress is saved with them.

## Sources

- Labs, exercises and slides: [KAUST Academy, 2026 Introduction to AI](https://github.com/KAUST-Academy/2026_Introduction_To_AI), GPL-3.0
- Day summaries: Hassan Mohammed Nasr, in the same repository
- Videos: Machine Learning Specialization, Andrew Ng, DeepLearning.AI
- Study notes: Samar
- Updated slides and the 2026 practical exam: [KAUST-Academy/Artificial-Intelligence-Courses](https://github.com/KAUST-Academy/Artificial-Intelligence-Courses), GPL-3.0
- Library videos: Tech With Tim (pandas), NeuralNine (scikit-learn, PyTorch)
- Past questions and the 2024 practical exam: [Study Question Bank](https://github.com/os17re/Study-Question-Bank) by @os17re
