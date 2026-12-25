/*
 * Stage 2 · Day 4 – Unsupervised Learning (اليوم 4 – التعلم غير المُراقَب) — question bank
 * Source of truth for the order and scope: the KAUST Academy 2026 "Introduction to AI" Stage 2 slides (Day 1–4).
 * ------------------------------------------------------------
 * HOW TO ADD A QUESTION: copy one object below and edit it.
 *   id          unique, never reuse (progress & bookmarks are stored by id) — next free: ul-009
 *   src         where the question came from
 *   topic       one of the ids in the "topics" list below (shown as a tag and as a filter)
 *   isCompilation  true = past exam / compilation question (shows under the تجميعات filter).
 *               Leave it out for practice questions that are not from exams.
 *   text        question text. Supports `inline code`, **bold**, $math$, $$display math$$
 *   code        (optional) code block shown under the question; indentation is kept
 *   image       (optional) picture shown under the question, e.g. "data/stage-2/img/name.png"; add imageAlt
 *   options     answer choices, in the original order
 *   answer      index of the correct option (0 = first)
 *   explanation { en: "...", ar: "..." }  ("1. " lines become numbered steps)
 *   note        (optional) small transcription note
 *   flag        (optional) reason the question needs review — shows a yellow note
 * Strings are JSON-style, so a LaTeX backslash is written twice (\\sigma).
 * This subject has no lessons: questions are grouped by topic, in the order of the slides. There are no difficulty levels.
 * Ids are permanent and are not in display order (new questions get the next free number).
 */
window.QUESTION_BANK = window.QUESTION_BANK || {};
window.QUESTION_BANK["unsupervised-learning"] = {
  title: "Day 4 – Unsupervised Learning",
  lessons: [],
  topics: [
    { id: "kmeans", title: "K-Means" },
    { id: "pca", title: "PCA" },
    { id: "tsne", title: "t-SNE" },
    { id: "autoencoders", title: "Autoencoders" }
  ],
  questions: [
{ id: "ul-001", src: "Q bay 4 (Day 4 sample questions) Q6", topic: "kmeans", isCompilation: true,
  text: "What is a major limitation of K-Means?",
  options: ["It’s too slow for practical use", "You must specify the number of clusters K in advance", "It only works on image data", "It requires labeled data"],
  answer: 1,
  explanation: {
    en: "K-Means needs the **number of clusters K before it starts** — choosing K (e.g. with the elbow method) is one of its main limitations.",
    ar: "K-Means يحتاج **عدد المجموعات K قبل البدء**، واختيار K (مثلًا بطريقة الكوع) من أهم عيوبه."
  } },
{ id: "ul-002", src: "Q bay 4 (Day 4 sample questions) Q1", topic: "kmeans", isCompilation: true,
  text: "What does the “Within-Cluster Sum of Squares” (WCSS) measure?",
  options: ["The distance between cluster centers", "The total variance in the original dataset", "The sum of squared distances from each point to its assigned cluster center", "The number of iterations needed for convergence"],
  answer: 2,
  explanation: {
    en: "WCSS adds up the **squared distance from each point to its own cluster center** — it measures how tight the clusters are. It is what the elbow method plots against K.",
    ar: "WCSS يجمع **مربع المسافة بين كل نقطة ومركز مجموعتها** — أي يقيس تماسك المجموعات، وهو ما نرسمه مقابل K في طريقة الكوع."
  } },
{ id: "ul-003", src: "Q bay 4 (Day 4 sample questions) Q8", topic: "pca", isCompilation: true,
  text: "What is the first step in performing PCA?",
  options: ["Calculate eigenvalues", "Center the data by subtracting the mean", "Select the number of components", "Normalize to unit variance"],
  answer: 1,
  explanation: {
    en: "Step 1 of PCA is to **center the data** (subtract the mean of each feature), so the principal directions pass through the middle of the data.",
    ar: "الخطوة الأولى في PCA هي **توسيط البيانات** (طرح متوسط كل ميزة) حتى تمر الاتجاهات الرئيسية بمنتصف البيانات."
  } },
{ id: "ul-004", src: "Q bay 4 (Day 4 sample questions) Q7", topic: "pca", isCompilation: true,
  text: "In PCA, the first principal component (PC1) represents:",
  options: ["The mean of all features", "The direction with the maximum variance in the data", "The most common data point", "The original first feature"],
  answer: 1,
  explanation: {
    en: "PC1 is the **direction along which the data varies the most** (maximum variance). PC2 is the next one, perpendicular to PC1.",
    ar: "المكون الأول PC1 هو **الاتجاه الذي تتغير فيه البيانات أكثر** (أعلى تباين)، ثم PC2 عمودي عليه."
  } },
{ id: "ul-005", src: "Q bay 4 (Day 4 sample questions) Q2", topic: "pca", isCompilation: true,
  text: "You apply PCA and reduce data from 1000 dimensions to 50 dimensions, keeping 95% of variance. Then you apply K-Means. What is the main benefit of doing PCA first?",
  options: ["K-Means will find more clusters", "Reduces computational cost and noise, potentially improving clustering quality", "K-Means cannot work in high dimensions", "PCA always improves clustering accuracy"],
  answer: 1,
  explanation: {
    en: "Keeping 50 components with 95% of the variance throws away mostly noise and makes distances cheaper to compute, which **reduces cost and noise and can improve clustering**. It does not guarantee better clusters.",
    ar: "الاحتفاظ بـ 50 مكونًا تحمل 95% من التباين يحذف غالبًا الضجيج ويجعل حساب المسافات أسرع، فـ **يقل الحساب والضجيج وقد تتحسن العنقدة**، لكنه لا يضمن ذلك."
  } },
{ id: "ul-006", src: "Q bay 4 (Day 4 sample questions) Q5", topic: "tsne", isCompilation: true,
  text: "What is the main goal of t-SNE?",
  options: ["To classify data points", "To create a 2D map where neighbors in high-D remain neighbors in 2D", "To compress data for storage", "To find cluster centers"],
  answer: 1,
  explanation: {
    en: "t-SNE is a **visualization** method: it builds a 2D/3D map where points that are neighbours in high dimensions stay neighbours. It is non-linear, unlike PCA.",
    ar: "t-SNE طريقة **للتصوير**: تبني خريطة ثنائية/ثلاثية الأبعاد تحافظ على أن الجيران في الأبعاد العالية يبقون جيرانًا. وهي غير خطية بخلاف PCA."
  } },
{ id: "ul-007", src: "Q bay 4 (Day 4 sample questions) Q3", topic: "autoencoders", isCompilation: true,
  text: "Why might you prefer an autoencoder over PCA for compressing complex image data?",
  options: ["Autoencoders are always faster", "Autoencoders can learn non-linear compressions, PCA is limited to linear", "PCA requires more memory", "Autoencoders don’t need training"],
  answer: 1,
  explanation: {
    en: "PCA can only find **linear** projections. An autoencoder is a neural network, so it can learn **non-linear** compressions, which suit complex data like images.",
    ar: "PCA يجد إسقاطات **خطية** فقط، أما المُرمِّز التلقائي فشبكة عصبية تتعلم ضغطًا **غير خطي** يناسب البيانات المعقدة مثل الصور."
  } },
{ id: "ul-008", src: "Q bay 4 (Day 4 sample questions) Q4", topic: "autoencoders", isCompilation: true,
  text: "You train an autoencoder for image generation. To create a new image, you:",
  options: ["Feed a training image through the encoder", "Sample a random vector z and pass it through the decoder", "Use PCA on the latent space", "Run K-Means on encoded representations"],
  answer: 1,
  explanation: {
    en: "To generate a new image you only need the **decoder**: sample a random latent vector $z$ and decode it. Passing a training image through the encoder just reconstructs it.",
    ar: "لتوليد صورة جديدة نحتاج **المفكك (decoder)** فقط: نأخذ متجهًا عشوائيًا $z$ ونمرره عليه. أما إدخال صورة تدريب في المُرمِّز فيعيد بناءها فقط."
  } }
  ]
};
