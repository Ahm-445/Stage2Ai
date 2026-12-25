# Stage 2 study site

A study site for the KAUST Academy Stage 2 exam on 14 January 2027: a daily plan, Andrew Ng's videos next to the notes, interactive labs, past questions and three full exams.

Plain HTML, CSS and JavaScript. No build step, no database, no login. Each person's name and progress are saved only in their own browser.

## Open it on your computer

YouTube videos do not play when you double-click `index.html`. Start a small server in this folder instead:

    python3 -m http.server 8000

Then open http://localhost:8000

## Put it online with GitHub and Render

1. Create a new repository on GitHub and upload everything in this folder, with `index.html` at the top level.
2. In Render, choose **New**, then **Static Site**, and select the repository.
3. Leave **Build Command** empty and set **Publish Directory** to `.`
4. Create the site and share its link.

Render updates the site after every push. Anyone with the link can open it. Search engines are asked not to list it.

## Change the content

| To change | Edit |
|---|---|
| Videos, notes and order of the days | `data/plan.js` |
| Lab exercises | `data/labs.js` |
| Past questions | `data/bank/` (same files as Study Question Bank, Stage 2) |
| Time series practice questions | `data/time-series.js` |
| Practical exams 1 to 3 | `data/practical-exams.js` |

**Add a video.** In `data/plan.js`, replace `null` with `{ yt: "VIDEO_ID", d: "12:30" }`. For SVM, look for `"Support vector machines"`.

**Notes.** The pages of ModfiyLec are pictures in `notes/ml/`, and `"ml:55"` means page 55. Time series uses the KAUST slides in `slides/d4/`, because ModfiyLec has no time series part. If you add one, save its pages as `65.webp` and so on, and change the `s1` to `s11` lessons.

Lesson, question and lab ids must not change: progress is saved with them.

## Sources

- Slides and labs: [KAUST Academy, Introduction to AI](https://github.com/KAUST-Academy/2026_YASERF_Introduction_to_AI), GPL-3.0
- Videos: Machine Learning Specialization, Andrew Ng, DeepLearning.AI
- Study notes (ModfiyLec): Samar
- Library videos: Tech With Tim (pandas), NeuralNine (scikit-learn, PyTorch)
- Past questions and the 2024 practical exam: [Study Question Bank](https://github.com/os17re/Study-Question-Bank) by @os17re
