/*
 * Stage 2 · Day 1 – Machine Learning Foundations (اليوم 1 – أساسيات تعلم الآلة) — question bank
 * Source of truth for the order and scope: the KAUST Academy 2026 "Introduction to AI" Stage 2 slides (Day 1–4).
 * ------------------------------------------------------------
 * HOW TO ADD A QUESTION: copy one object below and edit it.
 *   id          unique, never reuse (progress & bookmarks are stored by id) — next free: mlf-121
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
window.QUESTION_BANK["ml-foundations"] = {
  title: "Day 1 – Machine Learning Foundations",
  lessons: [],
  topics: [
    { id: "intro", title: "What is ML?" },
    { id: "pillars", title: "Model · Loss · Optimizer" },
    { id: "challenges", title: "ML challenges" },
    { id: "fit", title: "Over- & underfitting" },
    { id: "split", title: "Data splitting" },
    { id: "metrics", title: "Metrics" },
    { id: "mitigation", title: "Fixing overfitting" },
    { id: "prep", title: "Data preparation" }
  ],
  questions: [
{ id: "mlf-001", src: "Examiy AI-generated Day 1 quiz Q42", topic: "intro",
  text: "Machine Learning is defined as the field of study that gives computers the ability to learn using data without being:",
  options: ["Explicitly programmed", "Connected to the internet", "Provided with structured data", "Supervised by humans"],
  answer: 0,
  explanation: {
    en: "Machine Learning gives computers the ability to learn from data **without being explicitly programmed** with the rules.",
    ar: "تعلم الآلة يعطي الحاسب القدرة على التعلم من البيانات **دون برمجة صريحة** للقواعد."
  } },
{ id: "mlf-002", src: "D1 – stage2 MCQ Q1 · Examiy AI-generated Day 1 quiz Q1", topic: "intro", isCompilation: true,
  text: "What best distinguishes Machine Learning from traditional programming?",
  options: ["ML requires no data", "ML explicitly defines rules", "ML infers rules from data and answers", "ML only works for images"],
  answer: 2,
  explanation: {
    en: "Traditional programming takes **rules + data** and produces answers. Machine Learning takes **data + answers** and infers the rules (the model) by itself.",
    ar: "البرمجة التقليدية تأخذ **القواعد + البيانات** وتنتج الإجابات، أما تعلم الآلة فيأخذ **البيانات + الإجابات** ويستنتج القواعد (النموذج) بنفسه."
  } },
{ id: "mlf-003", src: "Examiy AI-generated Day 1 quiz Q2", topic: "intro",
  text: "Which of the following is an example of structured data?",
  options: ["Emails and tweets", "Medical images and surveillance video", "Stock prices and IoT sensor readings", "Voice commands and music processing"],
  answer: 2,
  explanation: {
    en: "Structured data fits neatly into rows and columns (tables), like stock prices and IoT sensor readings. Emails, images, video and audio are unstructured.",
    ar: "البيانات المهيكلة تُرتّب في صفوف وأعمدة (جداول) مثل أسعار الأسهم وقراءات الحساسات. أما الإيميلات والصور والفيديو والصوت فهي غير مهيكلة."
  } },
{ id: "mlf-004", src: "D1 – stage2 MCQ Q2", topic: "intro", isCompilation: true,
  text: "Which type of data is best handled by traditional Machine Learning (not Deep Learning)?",
  options: ["Images", "Audio", "Text", "Tabular data"],
  answer: 3,
  explanation: {
    en: "Traditional ML (e.g. tree-based models) works best on **tabular / structured** data. Images, audio and text are unstructured, where Deep Learning dominates.",
    ar: "تعلم الآلة التقليدي (مثل نماذج الأشجار) يتفوق في البيانات **الجدولية / المهيكلة**، أما الصور والصوت والنصوص فهي غير مهيكلة ويتفوق فيها التعلم العميق."
  } },
{ id: "mlf-012", src: "Examiy AI-generated Day 1 quiz Q43", topic: "intro",
  text: "Which statement accurately describes the relationship between Machine Learning and Deep Learning regarding data types?",
  options: ["Deep Learning excels at Structured Data, while Machine Learning dominates Unstructured Data.", "Machine Learning excels at Unstructured Data, while Deep Learning dominates Structured Data.", "Machine Learning excels at Structured Data, while Deep Learning dominates Unstructured Data.", "Both Machine Learning and Deep Learning perform equally well on all data types."],
  answer: 2,
  explanation: {
    en: "Classic ML excels on structured (tabular) data; Deep Learning dominates unstructured data such as images, audio and text.",
    ar: "تعلم الآلة التقليدي يتفوق في البيانات المهيكلة (الجدولية)، والتعلم العميق يتفوق في البيانات غير المهيكلة مثل الصور والصوت والنص."
  } },
{ id: "mlf-005", src: "D1 – stage2 MCQ True/False Q42", topic: "intro", isCompilation: true,
  text: "True or False: Deep Learning generally outperforms ML on tabular data.",
  options: ["True", "False"],
  answer: 1,
  explanation: {
    en: "False. On **tabular** (structured) data, traditional ML such as tree-based models usually wins; Deep Learning shines on unstructured data (images, audio, text).",
    ar: "خطأ. في البيانات **الجدولية** (المهيكلة) يتفوق غالبًا تعلم الآلة التقليدي مثل نماذج الأشجار، أما التعلم العميق فيتفوق في البيانات غير المهيكلة (صور وصوت ونص)."
  } },
{ id: "mlf-006", src: "D1 – stage2 MCQ Q3 · Examiy AI-generated Day 1 quiz Q44", topic: "intro", isCompilation: true,
  text: "Predicting house prices is an example of:",
  options: ["Classification", "Clustering", "Regression", "Reinforcement Learning"],
  answer: 2,
  explanation: {
    en: "A house price is a **continuous number**, so predicting it is a **regression** task. Classification predicts categories.",
    ar: "سعر البيت **عدد مستمر**، فالتنبؤ به مسألة **انحدار (Regression)**. أما التصنيف فيتنبأ بفئات."
  } },
{ id: "mlf-007", src: "Examiy AI-generated Day 1 quiz Q3", topic: "intro",
  text: "A machine learning task where the goal is to predict whether an email is 'spam' or 'not spam' is an example of:",
  options: ["Regression", "Clustering", "Classification", "Dimensionality Reduction"],
  answer: 2,
  explanation: {
    en: "\"Spam\" vs \"not spam\" are two **categories**, so this is (binary) classification.",
    ar: "\"Spam\" و\"Not spam\" فئتان، فالمسألة **تصنيف** (ثنائي)."
  } },
{ id: "mlf-008", src: "Examiy AI-generated Day 1 quiz Q4", topic: "intro",
  text: "In which type of machine learning does an agent learn by taking actions in an environment to maximize a cumulative reward?",
  options: ["Supervised Learning", "Unsupervised Learning", "Reinforcement Learning", "Semi-supervised Learning"],
  answer: 2,
  explanation: {
    en: "In **Reinforcement Learning** an agent takes actions in an environment and learns from rewards to maximise the total (cumulative) reward.",
    ar: "في **التعلم المعزز** يتخذ الوكيل (agent) أفعالًا في بيئة ويتعلم من المكافآت ليزيد مجموع المكافأة."
  } },
{ id: "mlf-009", src: "D1 – stage2 MCQ Q4", topic: "intro", isCompilation: true,
  text: "What is the goal of unsupervised learning?",
  options: ["Predict labeled outputs", "Learn by rewards", "Discover hidden structure", "Minimize cross-entropy"],
  answer: 2,
  explanation: {
    en: "Unsupervised learning has **no labels**; its goal is to discover hidden structure (groups, patterns) in the data.",
    ar: "التعلم غير المراقب **بلا تسميات (labels)**، وهدفه اكتشاف البنية الخفية (مجموعات وأنماط) في البيانات."
  } },
{ id: "mlf-010", src: "Examiy AI-generated Day 1 quiz Q45", topic: "intro",
  text: "Customer segmentation, where similar customers are grouped together without prior labels, is an example of:",
  options: ["Regression", "Classification", "Clustering", "Reinforcement Learning"],
  answer: 2,
  explanation: {
    en: "Grouping similar customers **without labels** is **clustering**, an unsupervised task.",
    ar: "تجميع العملاء المتشابهين **دون تسميات** هو **العنقدة (Clustering)**، وهي مهمة غير مراقبة."
  } },
{ id: "mlf-011", src: "KAUST Stage 2 2024 old theory exam Q51", topic: "intro", isCompilation: true,
  text: "What distinguishes unsupervised learning from supervised learning in machine learning?",
  options: ["Use of labeled training data", "Learning from unlabeled data to discover patterns, structures, or relationships", "The focus on classification tasks only", "Dependence on human-labeled examples"],
  answer: 1,
  explanation: {
    en: "Supervised learning uses labeled data; unsupervised learning learns from **unlabeled** data to find patterns or structure. The other options describe supervised learning.",
    ar: "التعلم المراقب يستخدم بيانات لها تسميات، أما غير المراقب فيتعلم من بيانات **بلا تسميات** ليكتشف الأنماط والبُنى. والخيارات الأخرى تصف التعلم المراقب."
  } },
{ id: "mlf-013", src: "Day 1 Sample Questions Q1", topic: "pillars", isCompilation: true,
  text: "What are the three essential components of every supervised learning algorithm?",
  options: ["Data, Computer, Programmer", "Model, Loss Function, Optimizer", "Training, Testing, Validation", "Input, Output, Gradient"],
  answer: 1,
  explanation: {
    en: "Every supervised learning algorithm has three pillars: the **Model** (hypothesis), the **Loss Function** (the critic) and the **Optimizer** (the teacher).",
    ar: "كل خوارزمية تعلم مراقب لها ثلاث ركائز: **النموذج** (الفرضية)، و**دالة الخسارة** (الناقد)، و**المُحسِّن** (المعلم)."
  } },
{ id: "mlf-014", src: "Examiy AI-generated Day 1 quiz Q5", topic: "pillars",
  text: "Which of the following is NOT one of the three specific components of every supervised learning algorithm?",
  options: ["The Hypothesis (Model)", "The Loss Function", "The Optimizer", "The Data Preprocessor"],
  answer: 3,
  explanation: {
    en: "The three components are the Hypothesis (model), the Loss Function and the Optimizer. A data preprocessor is part of data preparation, not one of the three pillars.",
    ar: "المكونات الثلاثة هي النموذج ودالة الخسارة والمُحسِّن. أما معالجة البيانات فجزء من تجهيز البيانات وليست من الركائز الثلاث."
  } },
{ id: "mlf-015", src: "Examiy AI-generated Day 1 quiz Q6", topic: "pillars",
  text: "What is the primary role of the 'Hypothesis' (Model) in a supervised learning algorithm?",
  options: ["To quantify the cost of the model's errors.", "To update model parameters to minimize loss.", "To map inputs to predictions using a mathematical function.", "To split the data into training and testing sets."],
  answer: 2,
  explanation: {
    en: "The hypothesis (model) is the mathematical function $f_\\theta(x)$ that **maps inputs to predictions**. The loss measures errors and the optimizer updates parameters.",
    ar: "النموذج هو الدالة الرياضية $f_\\theta(x)$ التي **تحوّل المدخلات إلى توقعات**. أما الخسارة فتقيس الخطأ، والمُحسِّن يحدّث المعاملات."
  } },
{ id: "mlf-016", src: "D1 – stage2 MCQ Q5", topic: "pillars", isCompilation: true,
  text: "Which component decides how wrong the model’s prediction is?",
  options: ["Hypothesis", "Optimizer", "Loss function", "Metric"],
  answer: 2,
  explanation: {
    en: "The **loss function** measures how far the prediction is from the true value. The optimizer then uses it to update the parameters.",
    ar: "**دالة الخسارة** تقيس بُعد التوقع عن القيمة الحقيقية، ثم يستخدمها المُحسِّن لتحديث المعاملات."
  } },
{ id: "mlf-017", src: "Examiy AI-generated Day 1 quiz Q46", topic: "pillars",
  text: "The 'Loss Function' is often referred to as 'The Critic' because it:",
  options: ["Updates the model's parameters.", "Maps inputs to predictions.", "Quantifies the cost of the model's errors.", "Selects the best hyperparameters."],
  answer: 2,
  explanation: {
    en: "The loss is \"the critic\" because it **judges** the model: it quantifies the cost of the model's errors. Updating parameters is the optimizer's job.",
    ar: "دالة الخسارة \"ناقد\" لأنها **تحكم** على النموذج: تقيس تكلفة أخطائه. أما تحديث المعاملات فهو عمل المُحسِّن."
  } },
{ id: "mlf-018", src: "KAUST Stage 2 2024 old theory exam Q50", topic: "pillars", isCompilation: true,
  text: "In machine learning, what is the purpose of a loss function?",
  options: ["To maximize accuracy", "To minimize computational complexity", "To quantify the error between predicted and actual values", "To control overfitting"],
  answer: 2,
  explanation: {
    en: "A loss function turns \"how wrong is the model?\" into a single number by comparing predictions with true values; training then minimises it.",
    ar: "دالة الخسارة تحوّل \"كم يخطئ النموذج؟\" إلى رقم واحد بمقارنة التوقعات بالقيم الحقيقية، ثم يقلّلها التدريب."
  } },
{ id: "mlf-019", src: "KAUST Stage 2 2024 old theory exam Q56", topic: "pillars", isCompilation: true,
  text: "The loss function depends on what?",
  options: ["The activation function used in the output layer", "The difference between predicted and actual values", "The learning rate of the optimizer", "The number of hidden layers in the neural network"],
  answer: 1,
  explanation: {
    en: "The loss is computed from the **predictions and the true values** (e.g. MSE averages the squared differences). The learning rate and number of layers affect training, not the loss formula.",
    ar: "الخسارة تُحسب من **التوقعات والقيم الحقيقية** (مثلًا MSE متوسط مربعات الفروق). أما معدل التعلم وعدد الطبقات فتؤثر على التدريب لا على صيغة الخسارة."
  } },
{ id: "mlf-024", src: "D1 – stage2 MCQ Q6", topic: "pillars", isCompilation: true,
  text: "Why must a loss function be differentiable?",
  options: ["To improve accuracy", "To calculate gradients", "To reduce variance", "To visualize results"],
  answer: 1,
  explanation: {
    en: "Gradient descent needs the **gradient** of the loss, and a gradient only exists if the loss is differentiable. That is why accuracy (not differentiable) is a metric, not a loss.",
    ar: "الانحدار التدريجي يحتاج **مشتقة (gradient)** الخسارة، ولا توجد مشتقة إلا إذا كانت الدالة قابلة للاشتقاق. لهذا الدقة (غير قابلة للاشتقاق) مقياس وليست دالة خسارة."
  } },
{ id: "mlf-025", src: "Examiy AI-generated Day 1 quiz Q21", topic: "pillars",
  text: "What is the key difference between a 'Loss Function' and a 'Metric' in machine learning?",
  options: ["Loss functions are used for evaluation, while metrics are used for training.", "Loss functions must be differentiable, while metrics must be interpretable by humans.", "Loss functions are only for classification, while metrics are only for regression.", "Loss functions are always more complex than metrics."],
  answer: 1,
  explanation: {
    en: "The **loss** is for the machine: it must be differentiable so gradients can be computed. The **metric** is for humans: it must be easy to interpret (e.g. accuracy, MAE).",
    ar: "**الخسارة** للآلة: يجب أن تكون قابلة للاشتقاق لحساب المشتقات. و**المقياس (metric)** للإنسان: يجب أن يكون سهل الفهم (مثل الدقة أو MAE)."
  } },
{ id: "mlf-026", src: "D1 – stage2 MCQ True/False Q41", topic: "pillars", isCompilation: true,
  text: "True or False: Accuracy can be used as a loss function.",
  options: ["True", "False"],
  answer: 1,
  explanation: {
    en: "False. Accuracy is a **metric**, not a loss: it is not differentiable (it changes in jumps), so gradient descent cannot use it.",
    ar: "خطأ. الدقة **مقياس** وليست دالة خسارة، لأنها غير قابلة للاشتقاق (تتغير بقفزات) فلا يستطيع الانحدار التدريجي استخدامها."
  } },
{ id: "mlf-020", src: "D1 – stage2 MCQ Q40", topic: "pillars", isCompilation: true,
  text: "The optimizer’s role is to:",
  options: ["Evaluate metrics", "Update parameters", "Select features", "Encode data"],
  answer: 1,
  explanation: {
    en: "The optimizer (\"the teacher\") **updates the parameters** θ to reduce the loss, e.g. gradient descent.",
    ar: "المُحسِّن (\"المعلم\") **يحدّث المعاملات** θ لتقليل الخسارة، مثل الانحدار التدريجي."
  } },
{ id: "mlf-021", src: "Examiy AI-generated Day 1 quiz Q8", topic: "pillars",
  text: "What is the core idea behind how Gradient Descent works?",
  options: ["It directly calculates the minimum of the loss function in a single step.", "It randomly updates parameters until the loss function decreases.", "It moves parameters in the direction that reduces loss by calculating the gradient.", "It only works for simple linear models and cannot be applied to neural networks."],
  answer: 2,
  explanation: {
    en: "Gradient descent computes the gradient (slope) of the loss and moves the parameters a small step in the **opposite** direction, which lowers the loss. It repeats this many times.",
    ar: "الانحدار التدريجي يحسب ميل (gradient) الخسارة ويحرّك المعاملات خطوة صغيرة **عكس** اتجاهه فتنخفض الخسارة، ويكرر ذلك مرات عديدة."
  } },
{ id: "mlf-022", src: "D1 – stage2 MCQ Q8", topic: "pillars", isCompilation: true,
  text: "What does the learning rate control?",
  options: ["Model capacity", "Dataset size", "Step size in gradient descent", "Feature importance"],
  answer: 2,
  explanation: {
    en: "The learning rate α sets the **size of each step**: $\\theta \\leftarrow \\theta - \\alpha \\nabla J$.",
    ar: "معدل التعلم α يحدد **حجم كل خطوة**: $\\theta \\leftarrow \\theta - \\alpha \\nabla J$."
  } },
{ id: "mlf-023", src: "KAUST Stage 2 2024 old theory exam Q1", topic: "pillars", isCompilation: true,
  text: "How do you select an initial parameter value for the first iteration of gradient descent?",
  options: ["Set it to one", "It should always be 0", "Randomly between 0 and 1", "Randomly"],
  answer: 3,
  explanation: {
    en: "Parameters are initialised **randomly** (usually small random values). Gradient descent then improves them step by step; there is no rule that they must start at 0, 1 or inside [0, 1].",
    ar: "تُهيّأ المعاملات **عشوائيًا** (عادة بقيم صغيرة)، ثم يحسّنها الانحدار التدريجي خطوة بخطوة، ولا يوجد شرط أن تبدأ بـ 0 أو 1 أو داخل [0, 1]."
  } },
{ id: "mlf-027", src: "Day 1 Sample Questions Q6", topic: "pillars", isCompilation: true,
  text: "In gradient descent, if the current parameter $\\theta = 10$, gradient $\\nabla J = 4$, and learning rate $\\alpha = 0.5$, what is the updated parameter $\\theta_{new}$?",
  options: ["$\\theta_{new} = 12$", "$\\theta_{new} = 8$", "$\\theta_{new} = 14$", "$\\theta_{new} = 6$"],
  answer: 1,
  explanation: {
    en: "$\\theta_{new} = \\theta - \\alpha \\nabla J = 10 - 0.5 \\times 4 = 8$. We **subtract** because we move against the gradient.",
    ar: "$\\theta_{new} = \\theta - \\alpha \\nabla J = 10 - 0.5 \\times 4 = 8$. نطرح لأننا نتحرك **عكس** اتجاه الميل."
  } },
{ id: "mlf-028", src: "KAUST Stage 2 2024 old theory exam Q39", topic: "pillars", isCompilation: true,
  text: "How can we find the minima of a function?",
  options: ["Find the first derivative and check if it equals to 1", "Check if the Second derivative is positive, given that the first derivative is equal to 0", "First the first derivative and check if it equals to 0", "Check if the Second derivative is negative given then the first derivative is equal to 0"],
  answer: 1,
  explanation: {
    en: "At a minimum the slope is zero ($f'(x) = 0$) **and** the curve bends upward ($f''(x) > 0$). A negative second derivative means a maximum, and $f'(x) = 0$ alone could be a maximum or a minimum.",
    ar: "عند القيمة الصغرى يكون الميل صفرًا ($f'(x) = 0$) **و** المنحنى مقعر للأعلى ($f''(x) > 0$). أما المشتقة الثانية السالبة فتعني قيمة عظمى، و$f'(x) = 0$ وحدها قد تكون عظمى أو صغرى."
  },
  note: "The original form's wording is kept, including “First the first derivative”." },
{ id: "mlf-033", src: "Examiy AI-generated Day 1 quiz Q47", topic: "pillars",
  text: "Why is a 'Closed-Form Solution' for finding the minimum of a loss function often impossible for complex models like neural networks?",
  options: ["It requires many iterations, which is inefficient for neural networks.", "It only works for non-differentiable loss functions.", "It finds an exact solution instantly but only works for simple problems.", "It is prone to getting stuck in local minima, unlike Gradient Descent."],
  answer: 2,
  explanation: {
    en: "A **closed-form solution** jumps straight to the exact minimum (like the normal equation for linear regression), but such a formula exists only for simple problems. For complex models like neural networks we must use iterative gradient descent.",
    ar: "**الحل المغلق (Closed-form)** يعطي القيمة الصغرى مباشرة (مثل المعادلة العادية في الانحدار الخطي)، لكنه متاح فقط للمسائل البسيطة. أما النماذج المعقدة كالشبكات العصبية فنستخدم معها الانحدار التدريجي التكراري."
  } },
{ id: "mlf-029", src: "KAUST Stage 2 2024 old theory exam Q38 · D1 – stage2 MCQ Q9 · Examiy AI-generated Day 1 quiz Q31", topic: "pillars", isCompilation: true,
  text: "In gradient descent, what happens when you select a learning rate that is too large?",
  options: ["It may take too long to converge to a minimum", "You may miss the minimum and your loss will start increasing", "The loss function will become concave.", "The convergence is faster and the loss decreases rapidly"],
  answer: 1,
  explanation: {
    en: "Steps that are too big **overshoot** the minimum, bouncing from side to side; the loss can grow and training **diverges**. A learning rate that is too small is the one that converges slowly.",
    ar: "الخطوات الكبيرة جدًا **تتجاوز** القيمة الصغرى وتتأرجح، فقد تزيد الخسارة و**يتباعد (diverge)** التدريب. أما معدل التعلم الصغير جدًا فهو الذي يجعل التقارب بطيئًا."
  } },
{ id: "mlf-030", src: "KAUST Stage 2 2024 old theory exam Q12", topic: "pillars", isCompilation: true,
  text: "Which hyperparameter would you change and how, if the training loss of a neural network is always increasing with epochs. (Assuming there are no other errors in the code)",
  options: ["Decrease the learning rate", "Increase the number training epochs", "Decrease the number of training epochs", "None of the above"],
  answer: 0,
  explanation: {
    en: "A training loss that keeps **rising** means the steps are too large and overshoot the minimum, so **decrease the learning rate**. Changing the number of epochs does not fix the direction of the loss.",
    ar: "خسارة التدريب التي **تزيد** باستمرار تعني أن الخطوات كبيرة وتتجاوز القيمة الصغرى، فالحل **تقليل معدل التعلم**. أما تغيير عدد الـ epochs فلا يصلح اتجاه الخسارة."
  } },
{ id: "mlf-031", src: "Day 1 Sample Questions Q10", topic: "pillars", isCompilation: true,
  text: "What does it mean when your validation loss starts at 0.5 and ends at 47.3?",
  options: ["Your model is learning in reverse", "The optimizer is trolling you", "Learning rate too high", "Algorithm is bad"],
  answer: 2,
  explanation: {
    en: "A loss that **explodes** from 0.5 to 47.3 is the classic sign of a learning rate that is too high: each update overshoots and training diverges.",
    ar: "خسارة **تنفجر** من 0.5 إلى 47.3 علامة كلاسيكية على معدل تعلم مرتفع جدًا: كل تحديث يتجاوز الهدف فيتباعد التدريب."
  } },
{ id: "mlf-032", src: "D1 – stage2 MCQ Q39", topic: "pillars", isCompilation: true,
  text: "Which process happens in the backward pass?",
  options: ["Prediction", "Loss computation", "Gradient calculation", "Feature scaling"],
  answer: 2,
  explanation: {
    en: "The forward pass makes the prediction and computes the loss; the **backward pass** computes the **gradients** of the loss with respect to every parameter.",
    ar: "المرور الأمامي يحسب التوقع والخسارة، و**المرور الخلفي** يحسب **المشتقات** للخسارة بالنسبة لكل معامل."
  } },
{ id: "mlf-038", src: "Examiy AI-generated Day 1 quiz Q10", topic: "challenges",
  text: "The 'Reality Gap' in Machine Learning refers to the challenge that:",
  options: ["Humans can generalize from one example, while machines need thousands.", "Machines can generalize from one example, while humans need thousands.", "Traditional programming is better at generalization than Machine Learning.", "Deep Learning models are less prone to the reality gap than traditional ML models."],
  answer: 0,
  explanation: {
    en: "The \"reality gap\" in the slides: a child can learn \"apple\" from one example, while a machine typically needs thousands of examples — so **insufficient data** is a real problem.",
    ar: "\"فجوة الواقع\" في الشرائح: الطفل يتعلم \"تفاحة\" من مثال واحد، بينما تحتاج الآلة آلاف الأمثلة، ولهذا **قلة البيانات** مشكلة حقيقية."
  } },
{ id: "mlf-039", src: "Examiy AI-generated Day 1 quiz Q11", topic: "challenges",
  text: "Sampling bias occurs when:",
  options: ["The training data contains too much noise or outliers.", "The model is too complex and memorizes the training data.", "The training data does not accurately reflect the real-world distribution.", "The model is too simple and cannot capture the underlying patterns."],
  answer: 2,
  explanation: {
    en: "**Sampling bias**: the training sample does not represent the real-world distribution (e.g. surveying only one city), so the model learns a skewed picture.",
    ar: "**انحياز العينة**: عينة التدريب لا تمثل التوزيع الحقيقي (مثل استطلاع مدينة واحدة فقط)، فيتعلم النموذج صورة منحازة."
  } },
{ id: "mlf-034", src: "Examiy AI-generated Day 1 quiz Q12", topic: "challenges",
  text: "What is the common solution for 'Poor Quality Data' issues like noise, outliers, and missing values?",
  options: ["Feature Engineering", "Data Cleaning", "Increasing model complexity", "Using a simpler loss function"],
  answer: 1,
  explanation: {
    en: "Noise, outliers and missing values are fixed by **data cleaning**.",
    ar: "الضجيج والقيم الشاذة والقيم المفقودة تُعالج بـ **تنظيف البيانات**."
  } },
{ id: "mlf-035", src: "Examiy AI-generated Day 1 quiz Q9", topic: "challenges",
  text: "Which of the following is considered a 'Bad Data' problem in Machine Learning?",
  options: ["Overfitting", "Underfitting", "Irrelevant features", "Incorrect learning rate"],
  answer: 2,
  explanation: {
    en: "The slides list the \"bad data\" problems: insufficient data, non-representative data, poor-quality data and **irrelevant features**. Overfitting and underfitting are \"bad algorithm\" (generalization) problems.",
    ar: "الشرائح تذكر مشاكل \"البيانات السيئة\": قلة البيانات، وعدم تمثيلها للواقع، ورداءة جودتها، و**الميزات غير المهمة**. أما الإفراط والنقص في التلاؤم فمشاكل خوارزمية (تعميم)."
  } },
{ id: "mlf-040", src: "Examiy AI-generated Day 1 quiz Q48", topic: "challenges",
  text: "A model that learns that 'snow background' correlates with 'Wolf' instead of recognizing actual animal features is an example of a model learning:",
  options: ["The true underlying signal.", "Generalization.", "Shortcuts (Laziness).", "A good fit."],
  answer: 2,
  explanation: {
    en: "The model latched onto an easy **shortcut** (snow in the background) instead of the real signal (the animal's features). The slides call this \"Shortcuts (Laziness)\"; it fails on wolves photographed without snow.",
    ar: "النموذج تعلّق بـ **اختصار** سهل (الثلج في الخلفية) بدل الإشارة الحقيقية (ملامح الحيوان). الشرائح تسميه \"Shortcuts (Laziness)\"، ويفشل مع ذئب بدون ثلج."
  } },
{ id: "mlf-036", src: "Examiy AI-generated Day 1 quiz Q13", topic: "challenges",
  text: "What is the primary goal of a machine learning model regarding unseen data?",
  options: ["To achieve zero error on the training data.", "To memorize all training data points perfectly.", "To perform well on new, unseen data.", "To have the most complex possible mathematical function."],
  answer: 2,
  explanation: {
    en: "What we really care about is **generalization**: good performance on new, unseen data — not zero training error or memorization.",
    ar: "ما يهمنا فعلًا هو **التعميم**: أداء جيد على بيانات جديدة لم يرها النموذج، وليس صفر خطأ في التدريب أو الحفظ."
  } },
{ id: "mlf-037", src: "D1 – stage2 MCQ True/False Q60", topic: "challenges", isCompilation: true,
  text: "True or False: Good data quality alone guarantees a good model.",
  options: ["True", "False"],
  answer: 1,
  explanation: {
    en: "False. Good data is necessary but not enough: you still need a suitable model, a good loss/optimizer, proper validation and tuning.",
    ar: "خطأ. البيانات الجيدة ضرورية لكنها لا تكفي، فما زلنا نحتاج نموذجًا مناسبًا ودالة خسارة ومُحسّنًا وتقييمًا وضبطًا صحيحًا."
  } },
{ id: "mlf-041", src: "Examiy AI-generated Day 1 quiz Q14", topic: "fit",
  text: "A model that is 'too simple' for the true pattern and cannot reach low error even with a lot of data is exhibiting:",
  options: ["Overfitting", "Good Fit", "Underfitting", "High Variance"],
  answer: 2,
  explanation: {
    en: "A model that is **too simple** to capture the pattern has high error everywhere, even with more data: that is **underfitting** (high bias).",
    ar: "النموذج **البسيط جدًا** على النمط يكون خطؤه عاليًا في كل مكان حتى مع بيانات أكثر: هذا **نقص التلاؤم (Underfitting)**."
  } },
{ id: "mlf-042", src: "Examiy AI-generated Day 1 quiz Q15", topic: "fit",
  text: "When a model is 'too flexible' and learns noise from the training data, performing poorly on new points, it is experiencing:",
  options: ["Underfitting", "Good Fit", "High Bias", "Overfitting"],
  answer: 3,
  explanation: {
    en: "A model that is **too flexible** memorises noise in the training data and then fails on new points: **overfitting** (high variance).",
    ar: "النموذج **المرن جدًا** يحفظ ضجيج بيانات التدريب ثم يفشل مع النقاط الجديدة: **الإفراط في التلاؤم (Overfitting)**."
  } },
{ id: "mlf-043", src: "D1 – stage2 MCQ Q11", topic: "fit", isCompilation: true,
  text: "Overfitting occurs when a model:",
  options: ["Is too simple", "Memorizes noise", "Has high bias", "Has high training loss"],
  answer: 1,
  explanation: {
    en: "Overfitting = the model **memorises the noise** of the training data instead of the general pattern. A model that is too simple (high bias) underfits.",
    ar: "الإفراط في التلاؤم = النموذج **يحفظ الضجيج** في بيانات التدريب بدل النمط العام. أما النموذج البسيط جدًا (انحياز عالٍ) فيعاني نقص التلاؤم."
  } },
{ id: "mlf-044", src: "D1 – stage2 MCQ True/False Q43", topic: "fit", isCompilation: true,
  text: "True or False: Overfitting implies good generalization.",
  options: ["True", "False"],
  answer: 1,
  explanation: {
    en: "False. Overfitting means **poor** generalization: great on training data, bad on new data.",
    ar: "خطأ. الإفراط في التلاؤم يعني تعميمًا **ضعيفًا**: ممتاز على التدريب وسيئ على البيانات الجديدة."
  } },
{ id: "mlf-045", src: "D1 – stage2 MCQ True/False Q54", topic: "fit", isCompilation: true,
  text: "True or False: A perfect training score guarantees good test performance.",
  options: ["True", "False"],
  answer: 1,
  explanation: {
    en: "False. A perfect training score may simply mean **memorization** (overfitting); only validation/test performance tells you about generalization.",
    ar: "خطأ. الدرجة الكاملة في التدريب قد تعني **الحفظ** (إفراط في التلاؤم)، والأداء على بيانات التحقق والاختبار هو ما يدل على التعميم."
  } },
{ id: "mlf-046", src: "KAUST Stage 2 2024 old theory exam Q40", topic: "fit", isCompilation: true,
  text: "What is a characteristic of overfitting in machine learning?",
  options: ["High accuracy on both training and new data", "High accuracy on training data, low accuracy on new data", "Low accuracy on both training and new data", "Low accuracy on training data, high accuracy on new data"],
  answer: 1,
  explanation: {
    en: "An overfitted model does very well on the data it memorised (training) but poorly on new data. Low accuracy on both is underfitting.",
    ar: "النموذج المفرط في التلاؤم ممتاز على البيانات التي حفظها (التدريب) وضعيف على البيانات الجديدة. أما الضعف في الاثنين فهو نقص تلاؤم."
  } },
{ id: "mlf-047", src: "KAUST Stage 2 2024 old theory exam Q47 · D1 – stage2 MCQ Q14 · Day 1 Sample Questions Q2", topic: "fit", isCompilation: true,
  text: "When the test loss is higher than the train loss this is called",
  options: ["Under-optimization", "Over-fitting", "Under-fitting", "Over-optimization"],
  answer: 1,
  explanation: {
    en: "Low training loss with a much higher test/validation loss (the two curves diverge) means the model memorised the training set: **overfitting**.",
    ar: "خسارة تدريب منخفضة مع خسارة اختبار/تحقق أعلى بكثير (تباعد المنحنيين) تعني أن النموذج حفظ بيانات التدريب: **إفراط في التلاؤم**."
  } },
{ id: "mlf-048", src: "KAUST Stage 2 2024 old theory exam Q57 · D1 – stage2 MCQ Q38", topic: "fit", isCompilation: true,
  text: "When do we achieve a good-fit ?",
  options: ["When train loss is low, and validation loss is higher", "When both train and validation loss are high", "When both train and validation loss are low", "None of the Above"],
  answer: 2,
  explanation: {
    en: "Good fit: **both** training and validation losses are low and close together. Low train + high validation is overfitting; both high is underfitting.",
    ar: "التلاؤم الجيد: خسارتا التدريب والتحقق **كلتاهما** منخفضتان ومتقاربتان. تدريب منخفض + تحقق مرتفع = إفراط، وكلاهما مرتفع = نقص تلاؤم."
  } },
{ id: "mlf-049", src: "KAUST Stage 2 2024 old theory exam Q49", topic: "fit", isCompilation: true,
  text: "What do both overfitting and underfitting have in common in terms of their impact on predictions?",
  options: ["They improve generalization to new data", "They lead to poor predictions on new data", "They have no effect on prediction accuracy", "They result in perfect predictions on new data"],
  answer: 1,
  explanation: {
    en: "Both are generalization failures: the underfitted model misses the pattern and the overfitted one memorises noise, so **both predict new data poorly**.",
    ar: "كلاهما فشل في التعميم: الناقص لا يلتقط النمط والمفرط يحفظ الضجيج، **فكلاهما يتنبأ بشكل سيئ على البيانات الجديدة**."
  } },
{ id: "mlf-051", src: "Examiy AI-generated Day 1 quiz Q17", topic: "fit",
  text: "In a loss curve, what pattern indicates that a model has started to overfit?",
  options: ["Both training and validation losses remain high.", "Both training and validation losses are low and track closely.", "Training loss decreases while validation loss starts to increase.", "Training loss increases while validation loss decreases."],
  answer: 2,
  explanation: {
    en: "Overfitting starts at the point where the **training loss keeps falling but the validation loss turns upward**. Both high = underfitting; both low and close = good fit.",
    ar: "يبدأ الإفراط عند النقطة التي **تستمر فيها خسارة التدريب بالنزول بينما تبدأ خسارة التحقق بالصعود**. كلاهما مرتفع = نقص تلاؤم، وكلاهما منخفض ومتقارب = تلاؤم جيد."
  } },
{ id: "mlf-052", src: "Examiy AI-generated Day 1 quiz Q35", topic: "fit",
  text: "If a model shows 'Train Loss High' and 'Validation Loss High', what is the most likely diagnosis and mitigation strategy?",
  options: ["Overfitting; Reduce Complexity.", "Underfitting; Increase Complexity.", "Good Fit; All good!", "Overfitting; Add More Data."],
  answer: 1,
  explanation: {
    en: "High training **and** validation loss: the model cannot even fit the training data → **underfitting**. The fix is to **increase complexity** (bigger model, more features, train longer).",
    ar: "خسارة تدريب **و**تحقق مرتفعتان: النموذج لا يستطيع حتى ملاءمة التدريب ← **نقص تلاؤم**. والحل **زيادة التعقيد** (نموذج أكبر أو ميزات أكثر أو تدريب أطول)."
  } },
{ id: "mlf-053", src: "Examiy AI-generated Day 1 quiz Q36", topic: "fit",
  text: "If a model shows 'Train Loss Low' and 'Validation Loss High', what is the most likely diagnosis and a potential mitigation strategy?",
  options: ["Underfitting; Reduce Complexity.", "Good Fit; All good!", "Overfitting; Reduce Complexity.", "Underfitting; Remove Noise Features."],
  answer: 2,
  explanation: {
    en: "Low train loss + high validation loss = **overfitting**. Mitigations: reduce complexity (or regularize), add more data, or remove noisy features.",
    ar: "خسارة تدريب منخفضة + تحقق مرتفعة = **إفراط في التلاؤم**. والحلول: تقليل التعقيد (أو التنظيم)، أو إضافة بيانات، أو حذف الميزات المزعجة."
  } },
{ id: "mlf-054", src: "D1 – stage2 MCQ Q10", topic: "fit", isCompilation: true,
  text: "Which model has the highest variance?",
  options: ["Underfitted model", "Good-fit model", "Overfitted model", "Linear model"],
  answer: 2,
  explanation: {
    en: "An overfitted model is very sensitive to the particular training sample — its predictions would change a lot with different data: that is **high variance**. An underfitted model has high bias.",
    ar: "النموذج المفرط حساس جدًا لعينة التدريب، فتتغير توقعاته كثيرًا مع بيانات مختلفة: هذا **تباين (variance) عالٍ**. أما الناقص فانحيازه (bias) عالٍ."
  } },
{ id: "mlf-055", src: "D1 – stage2 MCQ True/False Q51", topic: "fit", isCompilation: true,
  text: "True or False: Bias refers to error from overly complex models.",
  options: ["True", "False"],
  answer: 1,
  explanation: {
    en: "False. **Bias** is the error of an overly **simple** model (underfitting). Error from an overly complex model is **variance**.",
    ar: "خطأ. **الانحياز (Bias)** هو خطأ النموذج **البسيط** جدًا (نقص التلاؤم). أما خطأ النموذج المعقد جدًا فهو **التباين (Variance)**."
  } },
{ id: "mlf-056", src: "D1 – stage2 MCQ True/False Q52", topic: "fit", isCompilation: true,
  text: "True or False: Variance increases with model complexity.",
  options: ["True", "False"],
  answer: 0,
  explanation: {
    en: "True. As complexity grows the model can bend to fit noise, so its **variance rises** (while bias falls).",
    ar: "صحيح. كلما زاد التعقيد استطاع النموذج الانثناء ليلائم الضجيج، فـ **يزيد التباين** (ويقل الانحياز)."
  } },
{ id: "mlf-057", src: "D1 – stage2 MCQ Q25", topic: "fit", isCompilation: true,
  text: "Increasing polynomial degree increases:",
  options: ["Bias", "Variance", "Noise", "Sample size"],
  answer: 1,
  explanation: {
    en: "A higher polynomial degree makes the model more flexible, which **increases variance** (risk of overfitting) and reduces bias.",
    ar: "زيادة درجة كثيرة الحدود تجعل النموذج أكثر مرونة، فـ **يزيد التباين** (خطر الإفراط) ويقل الانحياز."
  } },
{ id: "mlf-050", src: "KAUST Stage 2 2024 old theory exam Q41", topic: "fit", isCompilation: true,
  text: "What does the x-axis typically represent on a loss plot during training iterations?",
  options: ["Epochs", "Learning rate", "Features", "Batch size"],
  answer: 0,
  explanation: {
    en: "Loss curves plot the loss (y-axis) against training progress — **epochs** or iterations (x-axis) — so you can watch training and validation loss over time.",
    ar: "منحنى الخسارة يرسم الخسارة (المحور y) مقابل تقدم التدريب — **الـ epochs** أو التكرارات (المحور x) — لنراقب خسارة التدريب والتحقق مع الوقت."
  } },
{ id: "mlf-058", src: "D1 – stage2 MCQ Q12 · Examiy AI-generated Day 1 quiz Q16", topic: "split", isCompilation: true,
  text: "What is the main purpose of a validation set?",
  options: ["Final evaluation", "Parameter updates", "Hyperparameter tuning", "Data cleaning"],
  answer: 2,
  explanation: {
    en: "Holdout split: the **training** set updates the weights, the **validation** set is used to tune hyperparameters and pick the best model, and the **test** set gives the final, unbiased evaluation.",
    ar: "في التقسيم: **التدريب** لتحديث الأوزان، و**التحقق (validation)** لضبط المعاملات الفائقة واختيار أفضل نموذج، و**الاختبار** للتقييم النهائي غير المنحاز."
  } },
{ id: "mlf-059", src: "D1 – stage2 MCQ True/False Q48", topic: "split", isCompilation: true,
  text: "True or False: Validation data should influence model weights.",
  options: ["True", "False"],
  answer: 1,
  explanation: {
    en: "False. Only the training set updates the weights. Validation data is for choosing hyperparameters/models; if it changed the weights it would stop being an honest check.",
    ar: "خطأ. فقط بيانات التدريب تحدّث الأوزان. أما بيانات التحقق فلاختيار المعاملات الفائقة والنموذج، ولو أثّرت على الأوزان لما بقيت فحصًا نزيهًا."
  } },
{ id: "mlf-062", src: "D1 – stage2 MCQ Q13", topic: "split", isCompilation: true,
  text: "Why is test data used only once?",
  options: ["To save computation", "To avoid leakage", "To increase bias", "To reduce variance"],
  answer: 1,
  explanation: {
    en: "If you look at the test set repeatedly and adjust the model, information \"leaks\" from the test set into your choices and the final score becomes over-optimistic. So it is used **once**, at the end.",
    ar: "إذا نظرت إلى بيانات الاختبار مرارًا وعدّلت النموذج، \"تتسرب\" معلوماتها إلى قراراتك فتصبح النتيجة متفائلة أكثر من الواقع. لذلك تُستخدم **مرة واحدة** في النهاية."
  } },
{ id: "mlf-060", src: "D1 – stage2 MCQ Q15 · Examiy AI-generated Day 1 quiz Q18", topic: "split", isCompilation: true,
  text: "Why is shuffling data important before splitting?",
  options: ["Increase accuracy", "Remove outliers", "Avoid order bias", "Reduce noise"],
  answer: 2,
  explanation: {
    en: "Data is often **ordered** (by date, class, …). Without shuffling, the train and test sets can come from different parts of the distribution. Shuffling makes both splits representative.",
    ar: "البيانات غالبًا **مرتبة** (بالتاريخ أو الفئة...). بدون خلط قد يأتي التدريب والاختبار من أجزاء مختلفة من التوزيع، والخلط يجعل كلا القسمين ممثلًا للبيانات."
  } },
{ id: "mlf-063", src: "D1 – stage2 MCQ True/False Q50", topic: "split", isCompilation: true,
  text: "True or False: Shuffling data fixes all splitting problems.",
  options: ["True", "False"],
  answer: 1,
  explanation: {
    en: "False. Shuffling fixes ordering bias, but not small-data \"luck\" (needs K-Fold), class imbalance (needs stratification) or time-series order (must not be shuffled).",
    ar: "خطأ. الخلط يعالج انحياز الترتيب فقط، ولا يعالج \"حظ\" البيانات القليلة (نحتاج K-Fold) ولا عدم توازن الفئات (نحتاج التقسيم الطبقي) ولا السلاسل الزمنية (لا تُخلط)."
  } },
{ id: "mlf-064", src: "D1 – stage2 MCQ Q16 · Examiy AI-generated Day 1 quiz Q49", topic: "split", isCompilation: true,
  text: "The main weakness of a single holdout split on small data is:",
  options: ["Overfitting", "High computation", "Lucky/unlucky splits", "Class imbalance"],
  answer: 2,
  explanation: {
    en: "With little data, one random split can be **lucky or unlucky** (an easy or hard test set), so the score is unreliable. K-Fold CV removes this luck factor.",
    ar: "مع بيانات قليلة قد يكون التقسيم الواحد **محظوظًا أو سيئ الحظ** (اختبار سهل أو صعب) فتكون النتيجة غير موثوقة، وK-Fold يزيل عامل الحظ."
  } },
{ id: "mlf-065", src: "Examiy AI-generated Day 1 quiz Q19", topic: "split",
  text: "Which data splitting strategy is most effective for small datasets to ensure every data point serves as a test sample exactly once and remove the 'luck factor' of a single split?",
  options: ["Holdout Split", "Ordered Split", "K-Fold Cross Validation", "Stratified Split"],
  answer: 2,
  explanation: {
    en: "**K-Fold Cross Validation** splits the data into K folds and rotates: each fold is the test set once, so every point is tested exactly once and the average score is reliable.",
    ar: "**K-Fold** يقسم البيانات إلى K أجزاء ويدوّر: كل جزء يكون اختبارًا مرة واحدة، فتُختبر كل نقطة مرة واحدة بالضبط ويكون متوسط النتيجة موثوقًا."
  } },
{ id: "mlf-066", src: "D1 – stage2 MCQ Q17", topic: "split", isCompilation: true,
  text: "K-Fold Cross Validation reduces:",
  options: ["Bias", "Variance due to random splits", "Training time", "Feature noise"],
  answer: 1,
  explanation: {
    en: "Averaging over K different splits reduces the **variance of the estimate** caused by one random split.",
    ar: "حساب المتوسط على K تقسيمات مختلفة يقلل **تباين التقدير** الناتج عن تقسيم عشوائي واحد."
  } },
{ id: "mlf-061", src: "D1 – stage2 MCQ True/False Q53", topic: "split", isCompilation: true,
  text: "True or False: Cross-validation uses all data for testing across folds.",
  options: ["True", "False"],
  answer: 0,
  explanation: {
    en: "True. Across the K rounds every fold serves as the test set once, so **all** the data is used for testing.",
    ar: "صحيح. خلال الجولات K يكون كل جزء اختبارًا مرة واحدة، فتُستخدم **كل** البيانات في الاختبار."
  } },
{ id: "mlf-067", src: "Day 1 Sample Questions Q8", topic: "split", isCompilation: true,
  text: "You have 100 samples and use 10-Fold CV. How many times is each sample used for training?",
  options: ["1 time", "9 times", "10 times", "Never, it's only used for testing"],
  answer: 1,
  explanation: {
    en: "In 10-Fold CV each sample is in the test fold **once** and in the training folds the other **9** times.",
    ar: "في 10-Fold تكون كل عينة في جزء الاختبار **مرة واحدة** وفي أجزاء التدريب **9** مرات."
  } },
{ id: "mlf-068", src: "D1 – stage2 MCQ Q18 · Examiy AI-generated Day 1 quiz Q20", topic: "split", isCompilation: true,
  text: "Why is stratification important in classification?",
  options: ["Speeds training", "Preserves feature scale", "Preserves class ratios", "Reduces overfitting"],
  answer: 2,
  explanation: {
    en: "With imbalanced classes (e.g. 99% / 1%), a random split could leave few or no minority samples in the test set. **Stratification** keeps the same class ratios in every split.",
    ar: "مع الفئات غير المتوازنة (99% / 1% مثلًا) قد لا يحتوي الاختبار على عينات من الفئة القليلة. **التقسيم الطبقي (Stratification)** يحافظ على نفس نسب الفئات في كل قسم."
  } },
{ id: "mlf-069", src: "D1 – stage2 MCQ True/False Q44", topic: "split", isCompilation: true,
  text: "True or False: Stratified K-Fold combines class balance and robust validation.",
  options: ["True", "False"],
  answer: 0,
  explanation: {
    en: "True. **Stratified K-Fold** = K-Fold (robust, uses all data) + stratification (each fold keeps the class ratios).",
    ar: "صحيح. **Stratified K-Fold** = K-Fold (تقييم متين يستخدم كل البيانات) + التقسيم الطبقي (كل جزء يحافظ على نسب الفئات)."
  } },
{ id: "mlf-070", src: "D1 – stage2 MCQ Q36", topic: "metrics", isCompilation: true,
  text: "Which metric is easiest to interpret for business users?",
  options: ["Loss", "Gradient", "Metric", "Weight"],
  answer: 2,
  explanation: {
    en: "The loss is for the optimizer; a **metric** (accuracy, MAE, …) is designed to be understood by people, so it is what you report to business users.",
    ar: "الخسارة للمُحسِّن، أما **المقياس (Metric)** مثل الدقة وMAE فمصمم ليفهمه الناس، ولهذا نعرضه لأصحاب العمل."
  } },
{ id: "mlf-071", src: "Examiy AI-generated Day 1 quiz Q7", topic: "metrics",
  text: "Which loss function is typically used for regression tasks?",
  options: ["Cross-Entropy Loss", "Mean Squared Error (MSE)", "F1-Score", "Accuracy"],
  answer: 1,
  explanation: {
    en: "Regression predicts numbers, so we use **MSE** (or MAE). Cross-entropy is for classification; F1 and accuracy are metrics, not losses.",
    ar: "الانحدار يتنبأ بأرقام فنستخدم **MSE** (أو MAE). أما Cross-Entropy فللتصنيف، وF1 والدقة مقاييس وليست دوال خسارة."
  } },
{ id: "mlf-072", src: "D1 – stage2 MCQ Q7", topic: "metrics", isCompilation: true,
  text: "Which loss is most common for classification?",
  options: ["MAE", "MSE", "Cross-Entropy", "RMSE"],
  answer: 2,
  explanation: {
    en: "Classification models output probabilities, and **cross-entropy** is the standard loss for comparing predicted probabilities with the true class.",
    ar: "نماذج التصنيف تُخرج احتمالات، و**Cross-Entropy** هي الخسارة المعتادة لمقارنة الاحتمالات المتوقعة بالفئة الحقيقية."
  } },
{ id: "mlf-073", src: "Day 1 Sample Questions Q4", topic: "metrics", isCompilation: true,
  text: "Given predictions: [10, 20, 30] and actual values: [12, 18, 32]. What is the MAE (Mean Absolute Error)?",
  options: ["2.0", "6.0", "4.67", "2.67"],
  answer: 0,
  explanation: {
    en: "Absolute errors: $|10-12| = 2$, $|20-18| = 2$, $|30-32| = 2$. MAE $= (2+2+2)/3 = 2.0$.",
    ar: "الأخطاء المطلقة: 2 و2 و2، إذن MAE $= 6/3 = 2.0$."
  } },
{ id: "mlf-074", src: "Examiy AI-generated Day 1 quiz Q23", topic: "metrics",
  text: "If a model predicting house prices has an MAE of $10,000, what does this directly imply?",
  options: ["The model is perfectly accurate.", "The model's predictions are, on average, off by $10,000.", "The model has a high risk of overfitting.", "The model is performing worse than a random guess."],
  answer: 1,
  explanation: {
    en: "MAE is the **average absolute error** in the target's units, so the predictions are off by about **$10,000 on average**. It says nothing by itself about overfitting.",
    ar: "MAE هو **متوسط الخطأ المطلق** بنفس وحدة الهدف، فالتوقعات تخطئ بحوالي **10,000 دولار في المتوسط**، ولا يدل وحده على الإفراط."
  } },
{ id: "mlf-085", src: "Examiy AI-generated Day 1 quiz Q22", topic: "metrics",
  text: "Which regression metric is more sensitive to outliers due to squaring the differences between actual and predicted values?",
  options: ["Mean Absolute Error (MAE)", "Mean Squared Error (MSE)", "Root Mean Squared Error (RMSE)", "R-squared"],
  answer: 1,
  explanation: {
    en: "MSE **squares** each error, so one large error dominates the average: MSE is more sensitive to outliers than MAE.",
    ar: "MSE **يربّع** كل خطأ، فالخطأ الكبير الواحد يسيطر على المتوسط، لذلك MSE أكثر حساسية للقيم الشاذة من MAE."
  } },
{ id: "mlf-075", src: "D1 – stage2 MCQ True/False Q47", topic: "metrics", isCompilation: true,
  text: "True or False: MAE is more sensitive to outliers than MSE.",
  options: ["True", "False"],
  answer: 1,
  explanation: {
    en: "False — it is the other way round. MSE squares errors, so **MSE** is more sensitive to outliers than MAE.",
    ar: "خطأ — العكس هو الصحيح. MSE يربّع الأخطاء، فـ **MSE** أكثر حساسية للقيم الشاذة من MAE."
  } },
{ id: "mlf-086", src: "D1 – stage2 MCQ Q37", topic: "metrics", isCompilation: true,
  text: "RMSE is preferred over MSE for interpretation because:",
  options: ["Smaller values", "Differentiable", "Same units as target", "Less sensitive"],
  answer: 2,
  explanation: {
    en: "MSE is in **squared** units (e.g. dollars²). Taking the square root gives **RMSE**, which is back in the same units as the target, so it is easier to interpret.",
    ar: "MSE بوحدات **مربعة** (دولار² مثلًا)، والجذر التربيعي يعطي **RMSE** بنفس وحدة الهدف، فيسهل تفسيره."
  } },
{ id: "mlf-076", src: "D1 – stage2 MCQ Q19 · Examiy AI-generated Day 1 quiz Q24", topic: "metrics", isCompilation: true,
  text: "Accuracy fails mainly when data is:",
  options: ["Large", "Noisy", "Imbalanced", "Continuous"],
  answer: 2,
  explanation: {
    en: "With 99% of samples in one class, a model that always predicts that class gets 99% accuracy while never finding the minority class. Accuracy is misleading on **imbalanced** data.",
    ar: "إذا كانت 99% من العينات في فئة واحدة، فالنموذج الذي يتنبأ بها دائمًا يحصل على دقة 99% دون أن يكتشف الفئة القليلة أبدًا. الدقة مضللة مع البيانات **غير المتوازنة**."
  } },
{ id: "mlf-087", src: "Examiy AI-generated Day 1 quiz Q25", topic: "metrics",
  text: "In a Confusion Matrix, what does a 'False Negative' (FN) represent?",
  options: ["The model correctly predicted a positive case.", "The model incorrectly predicted a positive case when it was actually negative.", "The model incorrectly predicted a negative case when it was actually positive.", "The model correctly predicted a negative case."],
  answer: 2,
  explanation: {
    en: "**False Negative**: the model said **negative**, but the case was actually **positive** (e.g. missing a real disease).",
    ar: "**False Negative**: النموذج قال **سلبي** والحالة في الحقيقة **إيجابية** (مثل تفويت مرض حقيقي)."
  } },
{ id: "mlf-077", src: "D1 – stage2 MCQ Q20", topic: "metrics", isCompilation: true,
  text: "Which metric answers: “Of predicted YES, how many were correct?”",
  options: ["Recall", "Accuracy", "Precision", "F1"],
  answer: 2,
  explanation: {
    en: "**Precision** $= \\dfrac{TP}{TP + FP}$: of everything the model called positive, how much was truly positive.",
    ar: "**الدقة الإيجابية (Precision)** $= \\dfrac{TP}{TP + FP}$: من كل ما قال النموذج إنه إيجابي، كم كان إيجابيًا فعلًا."
  } },
{ id: "mlf-078", src: "Day 1 Sample Questions Q5", topic: "metrics", isCompilation: true,
  text: "A confusion matrix shows: TP=40, FP=10, FN=5, TN=45. What is the Precision?",
  options: ["0.80 or 80%", "0.89 or 89%", "0.88 or 88%", "0.40 or 40%"],
  answer: 0,
  explanation: {
    en: "Precision $= \\dfrac{TP}{TP + FP} = \\dfrac{40}{40 + 10} = 0.80$. (Recall would be $40/45 \\approx 0.89$.)",
    ar: "Precision $= \\dfrac{40}{40 + 10} = 0.80$. (أما Recall فيساوي $40/45 \\approx 0.89$.)"
  } },
{ id: "mlf-088", src: "Examiy AI-generated Day 1 quiz Q26", topic: "metrics",
  text: "Which metric would you prioritize if the cost of 'False Positives' (e.g., marking a legitimate email as spam) is very high?",
  options: ["Recall", "Accuracy", "F1-Score", "Precision"],
  answer: 3,
  explanation: {
    en: "When **false positives** are expensive (a real email sent to spam), you want the \"yes\" predictions to be trustworthy: maximise **Precision**.",
    ar: "عندما تكون **الإيجابيات الخاطئة** مكلفة (إيميل حقيقي يذهب للـ spam) نريد أن تكون توقعات \"نعم\" موثوقة: نرفع **Precision**."
  } },
{ id: "mlf-079", src: "D1 – stage2 MCQ Q21", topic: "metrics", isCompilation: true,
  text: "Recall is most important when:",
  options: ["False positives are costly", "False negatives are dangerous", "Data is balanced", "Dataset is large"],
  answer: 1,
  explanation: {
    en: "**Recall** $= \\dfrac{TP}{TP + FN}$ measures how many real positives we caught, so it matters most when a **false negative** (a missed positive) is dangerous.",
    ar: "**Recall** $= \\dfrac{TP}{TP + FN}$ يقيس كم إيجابيًا حقيقيًا اكتشفنا، فهو الأهم عندما يكون **السلبي الخاطئ** (تفويت حالة) خطيرًا."
  } },
{ id: "mlf-080", src: "D1 – stage2 MCQ True/False Q46", topic: "metrics", isCompilation: true,
  text: "True or False: Recall focuses on minimizing false negatives.",
  options: ["True", "False"],
  answer: 0,
  explanation: {
    en: "True. Recall $= TP/(TP + FN)$, so improving recall means **reducing false negatives**.",
    ar: "صحيح. Recall $= TP/(TP + FN)$، فرفعه يعني **تقليل السلبيات الخاطئة**."
  } },
{ id: "mlf-089", src: "Examiy AI-generated Day 1 quiz Q27", topic: "metrics",
  text: "In a cancer detection model, which metric would be most critical to optimize to ensure that as many actual cancer cases as possible are identified, even if it means some false alarms?",
  options: ["Precision", "Accuracy", "Recall", "Specificity"],
  answer: 2,
  explanation: {
    en: "Missing a real cancer case (a false negative) is far worse than a false alarm, so we maximise **Recall** to catch as many actual cases as possible.",
    ar: "تفويت حالة سرطان حقيقية (سلبي خاطئ) أسوأ بكثير من إنذار خاطئ، فنرفع **Recall** لاكتشاف أكبر عدد من الحالات الحقيقية."
  } },
{ id: "mlf-090", src: "D1 – stage2 MCQ Q22 · Examiy AI-generated Day 1 quiz Q28", topic: "metrics", isCompilation: true,
  text: "Why does F1-score use the harmonic mean?",
  options: ["Easier to compute", "Penalizes imbalance between precision & recall", "Maximizes accuracy", "Reduces variance"],
  answer: 1,
  explanation: {
    en: "F1 $= 2\\cdot\\dfrac{P \\cdot R}{P + R}$. The **harmonic mean** is dragged down by the smaller value, so a model must be good at **both** precision and recall to score well.",
    ar: "F1 $= 2\\cdot\\dfrac{P \\cdot R}{P + R}$. **الوسط التوافقي** يقترب من القيمة الأصغر، فلا يحصل النموذج على F1 عالٍ إلا إذا كان جيدًا في Precision وRecall **معًا**."
  } },
{ id: "mlf-091", src: "Day 1 Sample Questions Q7", topic: "metrics", isCompilation: true,
  text: "If Precision = 100% but Recall = 0%, what is the F1-Score?",
  options: ["50%", "100%", "0%", "Undefined (division by zero)"],
  answer: 2,
  explanation: {
    en: "F1 $= 2\\cdot\\dfrac{1.0 \\times 0}{1.0 + 0} = 0$. The harmonic mean is 0 whenever either value is 0 — the arithmetic mean (50%) would hide the failure.",
    ar: "F1 $= 2\\cdot\\dfrac{1 \\times 0}{1 + 0} = 0$. الوسط التوافقي يساوي 0 إذا كانت إحدى القيمتين 0، بينما الوسط الحسابي (50%) يخفي الفشل."
  } },
{ id: "mlf-081", src: "Examiy AI-generated Day 1 quiz Q29", topic: "metrics",
  text: "What is the purpose of comparing your model's performance to a 'Dummy Baseline'?",
  options: ["To determine if your model is overly complex.", "To ensure your model is perfectly accurate.", "To check if your model has learned anything meaningful beyond simple guessing.", "To identify if your data contains irrelevant features."],
  answer: 2,
  explanation: {
    en: "A score means little alone. Comparing with a **dummy baseline** (e.g. always predicting the majority class or the median) shows whether the model learned anything beyond simple guessing.",
    ar: "الرقم وحده لا يعني الكثير. المقارنة مع **نموذج أساسي (Dummy baseline)** مثل توقع الفئة الأكثر أو الوسيط تبين هل تعلم النموذج شيئًا أكثر من التخمين."
  } },
{ id: "mlf-082", src: "D1 – stage2 MCQ Q23", topic: "metrics", isCompilation: true,
  text: "A dummy classifier baseline predicts:",
  options: ["Randomly", "Minority class", "Majority class", "Mean value"],
  answer: 2,
  explanation: {
    en: "The standard dummy classifier always predicts the **majority class** — any real model must beat it.",
    ar: "المصنف الأساسي (Dummy) يتنبأ دائمًا بـ **الفئة الأكثر تكرارًا**، وأي نموذج حقيقي يجب أن يتفوق عليه."
  } },
{ id: "mlf-092", src: "D1 – stage2 MCQ Q24 · KAUST Stage 2 2024 exam — questions from WhatsApp Q11", topic: "metrics", isCompilation: true,
  text: "For MAE baseline, we predict the:",
  options: ["Mean", "Median", "Mode", "Zero"],
  answer: 1,
  explanation: {
    en: "The constant that minimises the **absolute** error is the **median**, so the MAE baseline predicts the median (for MSE it would be the mean).",
    ar: "القيمة الثابتة التي تجعل الخطأ **المطلق** أصغر ما يمكن هي **الوسيط**، لذلك baseline الـ MAE يتنبأ بالوسيط (ومع MSE يكون المتوسط)."
  } },
{ id: "mlf-083", src: "Day 1 Sample Questions Q9", topic: "metrics", isCompilation: true,
  text: "Your boss asks: \"Why is the model only 60% accurate?\" You respond:",
  options: ["\"At least it's better than a coin flip!\"", "\"The other 40% is job security\"", "\"The baseline dummy model gets 55%, so we're learning!\"", "\"Have you seen the data? I'm surprised it's not negative\""],
  answer: 2,
  explanation: {
    en: "60% means nothing alone; comparing it with a **dummy baseline** (55%) shows the model has learned something beyond guessing.",
    ar: "نسبة 60% وحدها لا تعني شيئًا، ومقارنتها بالنموذج الأساسي (55%) تبين أن النموذج تعلم شيئًا أكثر من التخمين."
  } },
{ id: "mlf-084", src: "KAUST Stage 2 2024 old theory exam Q52", topic: "metrics", isCompilation: true,
  text: "When evaluating a model's performance, which aspect should be considered alongside the loss plot?",
  options: ["Execution time", "Model architecture complexity", "Number of features", "Additional metrics like accuracy, precision, or recall"],
  answer: 3,
  explanation: {
    en: "The loss is for training; to judge a classifier we also look at interpretable **metrics** such as accuracy, precision, recall and F1.",
    ar: "الخسارة للتدريب، ولتقييم المصنف ننظر أيضًا إلى **مقاييس** مفهومة مثل Accuracy وPrecision وRecall وF1."
  } },
{ id: "mlf-093", src: "KAUST Stage 2 2024 exam — questions from WhatsApp Q5", topic: "metrics", isCompilation: true,
  text: "In a binary classification problem, you trained a classifier and got accuracy = 2%. What does that mean?",
  options: ["My model is bad", "My model is good"],
  answer: 0,
  explanation: {
    en: "As a classifier it is bad: it is wrong 98% of the time — far below the 50% of random guessing. (Notice, though, that its predictions are almost always the **opposite** of the truth, so flipping them would give 98%.)",
    ar: "كمصنف هو سيئ: يخطئ في 98% من الحالات، وهذا أسوأ بكثير من التخمين العشوائي (50%). (لكن لاحظ أن توقعاته تقريبًا دائمًا **عكس** الحقيقة، فلو عكسناها لأصبحت الدقة 98%.)"
  },
  flag: "The source keys \"My model is bad\". As trained it is, but a 2% binary classifier is almost always wrong in a consistent way, so simply inverting its output gives 98% — some instructors accept \"good (if flipped)\"." },
{ id: "mlf-094", src: "KAUST Stage 2 2024 old theory exam Q3", topic: "mitigation", isCompilation: true,
  text: "What is the primary goal of hyperparameter tuning in machine learning?",
  options: ["Minimizing the number of features", "Maximizing model interpretability", "Finding the optimal values for parameters that are not learned during training", "Reducing the size of the training dataset"],
  answer: 2,
  explanation: {
    en: "**Hyperparameters** (learning rate, tree depth, number of layers, batch size …) are set before training and are not learned from the data. Tuning searches for their best values, using the validation set.",
    ar: "**المعاملات الفائقة** (معدل التعلم، عمق الشجرة، عدد الطبقات، حجم الدفعة...) تُحدد قبل التدريب ولا يتعلمها النموذج. والضبط يبحث عن أفضل قيمها باستخدام بيانات التحقق."
  } },
{ id: "mlf-100", src: "Examiy AI-generated Day 1 quiz Q30", topic: "mitigation",
  text: "Which type of hyperparameter controls the model's complexity or capacity (e.g., Tree Depth, Number of Neural Network Layers)?",
  options: ["Optimization Hyperparameters", "Structural Hyperparameters", "Data Preprocessing Parameters", "Loss Function Parameters"],
  answer: 1,
  explanation: {
    en: "The slides split hyperparameters into **structural** (control complexity/capacity: tree depth, number of layers) and **optimization** ones (learning rate, batch size).",
    ar: "الشرائح تقسم المعاملات الفائقة إلى **بنيوية (Structural)** تتحكم في التعقيد مثل عمق الشجرة وعدد الطبقات، و**تحسينية (Optimization)** مثل معدل التعلم وحجم الدفعة."
  } },
{ id: "mlf-095", src: "D1 – stage2 MCQ Q26", topic: "mitigation", isCompilation: true,
  text: "Which strategy directly combats overfitting?",
  options: ["Higher learning rate", "More features", "More data", "Smaller batch size"],
  answer: 2,
  explanation: {
    en: "**More (good) data** fills the gaps between points, making it much harder to memorise noise. A higher learning rate or more features do not reduce overfitting.",
    ar: "**البيانات الإضافية (الجيدة)** تملأ الفراغات بين النقاط فيصعب حفظ الضجيج. أما زيادة معدل التعلم أو الميزات فلا تقلل الإفراط."
  } },
{ id: "mlf-101", src: "Examiy AI-generated Day 1 quiz Q32", topic: "mitigation",
  text: "How does increasing the data size help mitigate overfitting?",
  options: ["It makes the model more complex, allowing it to learn more patterns.", "It forces the model to memorize noise more effectively.", "It fills the gaps between data points, making it harder for the model to memorize noise and forcing it to learn the true underlying signal.", "It reduces the number of features, simplifying the model."],
  answer: 2,
  explanation: {
    en: "With more data points the gaps between them shrink, so a wiggly curve that memorises noise no longer fits; the model is pushed to learn the **true underlying signal**.",
    ar: "مع زيادة النقاط تصغر الفراغات بينها، فلا يعود المنحنى المتعرج الذي يحفظ الضجيج مناسبًا، ويُجبر النموذج على تعلم **الإشارة الحقيقية**."
  } },
{ id: "mlf-102", src: "D1 – stage2 MCQ Q27 · Day 1 Sample Questions Q3 · Examiy AI-generated Day 1 quiz Q33", topic: "mitigation", isCompilation: true,
  text: "The curse of dimensionality occurs when:",
  options: ["Features decrease", "Dimensions increase", "Data is clean", "Model is linear"],
  answer: 1,
  explanation: {
    en: "**Curse of dimensionality**: as the number of features (dimensions) grows, the space grows exponentially, the data becomes **sparse**, and models can find fake patterns and overfit.",
    ar: "**لعنة الأبعاد**: كلما زاد عدد الميزات (الأبعاد) كبر الفضاء أُسّيًا وأصبحت البيانات **متناثرة**، فيجد النموذج أنماطًا وهمية ويفرط في التلاؤم."
  } },
{ id: "mlf-096", src: "D1 – stage2 MCQ True/False Q45", topic: "mitigation", isCompilation: true,
  text: "True or False: Increasing features always improves performance.",
  options: ["True", "False"],
  answer: 1,
  explanation: {
    en: "False. Extra (especially irrelevant) features can **hurt**: they add noise and trigger the curse of dimensionality.",
    ar: "خطأ. الميزات الإضافية (خصوصًا غير المهمة) قد **تضر**: تضيف ضجيجًا وتسبب لعنة الأبعاد."
  } },
{ id: "mlf-097", src: "Examiy AI-generated Day 1 quiz Q34", topic: "mitigation",
  text: "What is the solution to mitigate the 'Curse of Dimensionality'?",
  options: ["Increasing the model's complexity.", "Adding more irrelevant features.", "Feature Selection (removing irrelevant features).", "Decreasing the learning rate."],
  answer: 2,
  explanation: {
    en: "The fix for the curse of dimensionality is **feature selection**: keep the useful features and remove irrelevant ones.",
    ar: "علاج لعنة الأبعاد هو **اختيار الميزات**: نُبقي المفيد ونحذف غير المهم."
  } },
{ id: "mlf-098", src: "D1 – stage2 MCQ Q28", topic: "mitigation", isCompilation: true,
  text: "Feature selection helps by:",
  options: ["Increasing noise", "Increasing dimensions", "Removing irrelevant features", "Encoding labels"],
  answer: 2,
  explanation: {
    en: "Feature selection **removes irrelevant features**, which reduces noise and dimensions.",
    ar: "اختيار الميزات **يحذف الميزات غير المهمة**، فيقلل الضجيج والأبعاد."
  } },
{ id: "mlf-099", src: "D1 – stage2 MCQ True/False Q59", topic: "mitigation", isCompilation: true,
  text: "True or False: Feature selection helps reduce overfitting.",
  options: ["True", "False"],
  answer: 0,
  explanation: {
    en: "True. Fewer, more relevant features leave less room to memorise noise, which helps reduce overfitting.",
    ar: "صحيح. ميزات أقل وأكثر صلة تعني فرصة أقل لحفظ الضجيج، فيقل الإفراط."
  } },
{ id: "mlf-120", src: "Telegram quiz poll (course channel) 1", topic: "mitigation", isCompilation: true,
  text: "Which of the following is considered a 'structural' hyperparameter that controls model capacity ?",
  options: ["Learning Rate", "Batch size", "Number of training epochs", "Decision Tree Depth"],
  answer: 3,
  explanation: {
    en: "**Structural** hyperparameters set the size/complexity of the model itself (tree depth, number of layers, neurons). Learning rate, batch size and epochs are **optimization** hyperparameters: they change how we train, not how big the model is.",
    ar: "المعاملات **الهيكلية** تحدد حجم النموذج وتعقيده نفسه (عمق الشجرة، عدد الطبقات، عدد العصبونات). أما معدل التعلم وحجم الدفعة وعدد الحقب فهي معاملات **تحسين**: تغيّر طريقة التدريب لا حجم النموذج."
  } },
{ id: "mlf-103", src: "Examiy AI-generated Day 1 quiz Q37", topic: "prep",
  text: "What is the primary goal of Exploratory Data Analysis (EDA) before training a model?",
  options: ["To immediately fit the model to the raw data.", "To become a 'Detective' and understand the data's characteristics and potential problems.", "To generate new features from existing ones.", "To convert text data into numerical format."],
  answer: 1,
  explanation: {
    en: "EDA (\"know your data\") means becoming a **detective** before training: look at distributions, missing values, outliers and relationships — \"garbage in, garbage out\".",
    ar: "EDA (\"اعرف بياناتك\") يعني أن تكون **محققًا** قبل التدريب: تنظر إلى التوزيعات والقيم المفقودة والشاذة والعلاقات، لأن \"المدخلات السيئة تعطي نتائج سيئة\"."
  } },
{ id: "mlf-104", src: "D1 – stage2 MCQ True/False Q55", topic: "prep", isCompilation: true,
  text: "True or False: Cleaning data often takes most of a data scientist’s time.",
  options: ["True", "False"],
  answer: 0,
  explanation: {
    en: "True. The slides note that cleaning and preparing data takes about **80%** of a data scientist's time.",
    ar: "صحيح. الشرائح تذكر أن تنظيف البيانات وتجهيزها يأخذ حوالي **80%** من وقت عالم البيانات."
  } },
{ id: "mlf-105", src: "D1 – stage2 MCQ Q30", topic: "prep", isCompilation: true,
  text: "Models cannot handle NaN values because:",
  options: ["They increase variance", "They break mathematical operations", "They cause overfitting", "They reduce accuracy"],
  answer: 1,
  explanation: {
    en: "NaN is not a number, so any arithmetic with it gives NaN — the model's math (sums, products, gradients) breaks. Missing values must be dropped or imputed.",
    ar: "NaN ليست رقمًا، وأي عملية حسابية معها تعطي NaN، فتتعطل حسابات النموذج. لذلك يجب حذف القيم المفقودة أو تعويضها."
  } },
{ id: "mlf-113", src: "Examiy AI-generated Day 1 quiz Q38", topic: "prep",
  text: "If you have a column with many missing values (NaN) in your dataset, and you have a very large dataset, what is a viable strategy to handle these missing values?",
  options: ["Impute them with a random number.", "Drop the entire column, regardless of its importance.", "Drop the rows containing missing values.", "Encode them using One-Hot Encoding."],
  answer: 2,
  explanation: {
    en: "With a **very large** dataset, dropping the few rows that contain NaN loses little information. (Imputing with the mean/median is the usual alternative; random numbers or one-hot encoding are not.)",
    ar: "مع بيانات **كبيرة جدًا** فإن حذف الصفوف التي فيها NaN لا يضيّع إلا القليل. (والبديل المعتاد هو التعويض بالمتوسط أو الوسيط، وليس أرقامًا عشوائية أو One-Hot.)"
  } },
{ id: "mlf-106", src: "D1 – stage2 MCQ Q31 · Examiy AI-generated Day 1 quiz Q39", topic: "prep", isCompilation: true,
  text: "Feature scaling is important because:",
  options: ["It removes outliers", "It balances feature influence", "It encodes categories", "It increases data size"],
  answer: 1,
  explanation: {
    en: "Without scaling, a feature with large numbers (income 100k) would dominate one with small numbers (age 50). Scaling balances their influence.",
    ar: "بدون توحيد المقياس تسيطر الميزة ذات الأرقام الكبيرة (الدخل 100 ألف) على الصغيرة (العمر 50). التوحيد يوازن تأثيرها."
  } },
{ id: "mlf-107", src: "D1 – stage2 MCQ Q32", topic: "prep", isCompilation: true,
  text: "Min-Max scaling maps values to:",
  options: ["Mean = 0", "Std = 1", "[0, 1]", "[-1, 1]"],
  answer: 2,
  explanation: {
    en: "Min-Max scaling: $x' = \\dfrac{x - x_{min}}{x_{max} - x_{min}}$ maps values into **[0, 1]**. (Standardization gives mean 0 and std 1.)",
    ar: "Min-Max: $x' = \\dfrac{x - x_{min}}{x_{max} - x_{min}}$ يحوّل القيم إلى **[0, 1]**. (أما Standardization فيعطي متوسط 0 وانحراف معياري 1.)"
  } },
{ id: "mlf-114", src: "D1 – stage2 MCQ True/False Q56", topic: "prep", isCompilation: true,
  text: "True or False: Scaling is unnecessary for tree-based models.",
  options: ["True", "False"],
  answer: 0,
  explanation: {
    en: "True. Trees split on thresholds of one feature at a time (\"is age > 30?\"), so rescaling a feature does not change the splits.",
    ar: "صحيح. الأشجار تقسم على عتبة ميزة واحدة في كل مرة (\"هل العمر > 30؟\")، فتغيير مقياس الميزة لا يغيّر التقسيمات."
  } },
{ id: "mlf-115", src: "D1 – stage2 MCQ Q33", topic: "prep", isCompilation: true,
  text: "Label Encoding should be used when:",
  options: ["Categories are nominal", "No order exists", "Order matters", "Data is numeric"],
  answer: 2,
  explanation: {
    en: "Label encoding turns categories into 0, 1, 2 … which implies an **order**, so use it when the order is real (Low < Medium < High).",
    ar: "Label Encoding يحوّل الفئات إلى 0 و1 و2... وهذا يفترض **ترتيبًا**، فنستخدمه عندما يكون الترتيب حقيقيًا (منخفض < متوسط < مرتفع)."
  } },
{ id: "mlf-116", src: "Examiy AI-generated Day 1 quiz Q40", topic: "prep",
  text: "When should 'One-Hot Encoding' be used for categorical features?",
  options: ["When the categorical feature has an inherent order (e.g., Low, Medium, High).", "When the categorical feature has no inherent order (nominal data, e.g., Cat, Dog).", "When the feature is numerical and needs to be scaled.", "When dealing with missing values in a numerical column."],
  answer: 1,
  explanation: {
    en: "One-hot encoding is for **nominal** categories with no order (Cat, Dog). Ordered categories (Low, Medium, High) can use label/ordinal encoding.",
    ar: "One-Hot للفئات **الاسمية** التي لا ترتيب لها (قط، كلب). أما الفئات المرتبة (منخفض، متوسط، مرتفع) فتناسبها Label/Ordinal Encoding."
  } },
{ id: "mlf-117", src: "D1 – stage2 MCQ Q34", topic: "prep", isCompilation: true,
  text: "One-hot encoding avoids:",
  options: ["Overfitting", "Ordering assumptions", "Missing values", "Noise"],
  answer: 1,
  explanation: {
    en: "One-hot gives each category its own 0/1 column, so the model does not assume a fake **order** between categories (as 0, 1, 2 would).",
    ar: "One-Hot يعطي كل فئة عمودًا خاصًا (0/1)، فلا يفترض النموذج **ترتيبًا** وهميًا بين الفئات كما في 0 و1 و2."
  } },
{ id: "mlf-108", src: "D1 – stage2 MCQ True/False Q57", topic: "prep", isCompilation: true,
  text: "True or False: One-hot encoding increases dimensionality.",
  options: ["True", "False"],
  answer: 0,
  explanation: {
    en: "True. One-hot adds one new column per category, so it **increases the number of dimensions**.",
    ar: "صحيح. One-Hot يضيف عمودًا لكل فئة، فـ **تزيد الأبعاد**."
  } },
{ id: "mlf-109", src: "KAUST Stage 2 2024 old theory exam Q17 · Examiy AI-generated Day 1 quiz Q41", topic: "prep", isCompilation: true,
  text: "What is the primary purpose of feature engineering in machine learning?",
  options: ["Minimize model complexity", "Maximize training time", "Enhance interpretability of the model", "Improve the performance of the model by selecting or transforming relevant features"],
  answer: 3,
  explanation: {
    en: "Feature engineering creates, selects or transforms features to give the model more informative signals, which **improves performance**.",
    ar: "هندسة الميزات تنشئ أو تختار أو تحوّل الميزات لتعطي النموذج إشارات أكثر فائدة، فـ **يتحسن الأداء**."
  } },
{ id: "mlf-110", src: "D1 – stage2 MCQ Q35", topic: "prep", isCompilation: true,
  text: "Extracting “Is Weekend” from a date is an example of:",
  options: ["Scaling", "Cleaning", "Feature engineering", "Encoding"],
  answer: 2,
  explanation: {
    en: "Creating a new feature such as \"Is Weekend\" from a date is **feature engineering**.",
    ar: "إنشاء ميزة جديدة مثل \"هل هو عطلة نهاية الأسبوع\" من التاريخ هو **هندسة ميزات**."
  } },
{ id: "mlf-111", src: "D1 – stage2 MCQ True/False Q49", topic: "prep", isCompilation: true,
  text: "True or False: Feature engineering can add predictive power.",
  options: ["True", "False"],
  answer: 0,
  explanation: {
    en: "True. A well-designed new feature (e.g. price per m² or \"is weekend\") can expose patterns the raw columns hide.",
    ar: "صحيح. الميزة المصممة جيدًا (مثل السعر لكل متر أو \"هل هو ويكند\") قد تكشف أنماطًا تخفيها الأعمدة الأصلية."
  } },
{ id: "mlf-118", src: "D1 – stage2 MCQ Q29 · Examiy AI-generated Day 1 quiz Q50", topic: "prep", isCompilation: true,
  text: "Which is an example of data leakage?",
  options: ["Scaling features", "Using ID correlated with target", "Shuffling data", "One-hot encoding"],
  answer: 1,
  explanation: {
    en: "**Data leakage**: a feature (like an ID) that is correlated with the target only because of how the data was collected lets the model \"cheat\". It looks perfect in testing but fails in real use.",
    ar: "**تسرب البيانات**: ميزة (مثل ID) مرتبطة بالهدف فقط بسبب طريقة جمع البيانات تجعل النموذج \"يغش\"، فيبدو ممتازًا في الاختبار ويفشل في الواقع."
  } },
{ id: "mlf-112", src: "D1 – stage2 MCQ True/False Q58", topic: "prep", isCompilation: true,
  text: "True or False: Data leakage leads to overly optimistic results.",
  options: ["True", "False"],
  answer: 0,
  explanation: {
    en: "True. Leaked information makes validation/test scores look much better than what the model will achieve on truly new data.",
    ar: "صحيح. المعلومات المتسربة تجعل نتائج التحقق والاختبار أفضل بكثير مما سيحققه النموذج على بيانات جديدة فعلًا."
  } },
{ id: "mlf-119", src: "KAUST Stage 2 2024 exam — questions from WhatsApp Q15", topic: "prep", isCompilation: true,
  text: "Example of Feature-Level Leakage?",
  options: ["Using days_until_churn", "Using patient ID", "Using final_sale_price to predict final_sale_price", "Normalizing before split"],
  answer: 2,
  explanation: {
    en: "Feeding the target itself (final_sale_price) in as a feature is the most direct **target leakage**: the model simply copies the answer. Normalizing before the split is leakage at the preprocessing level, not the feature level.",
    ar: "إدخال الهدف نفسه (final_sale_price) كميزة هو أوضح **تسرب للهدف**: النموذج ينسخ الإجابة. أما التوحيد قبل التقسيم فتسرب في مرحلة المعالجة وليس في الميزات."
  },
  flag: "The source keys C. Option A (days_until_churn, which is only known after a customer churns) is also feature-level leakage, and patient ID can leak too — so more than one option is defensible." }
  ]
};
