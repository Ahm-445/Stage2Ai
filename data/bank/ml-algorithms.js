/*
 * Stage 2 · Day 2 – Machine Learning Algorithms (اليوم 2 – خوارزميات تعلم الآلة) — question bank
 * Source of truth for the order and scope: the KAUST Academy 2026 "Introduction to AI" Stage 2 slides (Day 1–4).
 * ------------------------------------------------------------
 * HOW TO ADD A QUESTION: copy one object below and edit it.
 *   id          unique, never reuse (progress & bookmarks are stored by id) — next free: mla-072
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
window.QUESTION_BANK["ml-algorithms"] = {
  title: "Day 2 – Machine Learning Algorithms",
  lessons: [],
  topics: [
    { id: "losses", title: "Loss functions" },
    { id: "linear", title: "Linear regression" },
    { id: "regularization", title: "Regularization" },
    { id: "logistic", title: "Logistic regression & softmax" },
    { id: "knn", title: "k-NN" },
    { id: "svm", title: "Support vector machines" },
    { id: "trees", title: "Trees & ensembles" }
  ],
  questions: [
{ id: "mla-001", src: "Day 2 Sample Questions Q1", topic: "losses", isCompilation: true,
  text: "Why do we use MSE (Mean Squared Error) for regression instead of MAE?",
  options: ["MSE is easier to calculate", "MSE is differentiable everywhere and penalizes large errors more heavily", "MSE is always more accurate", "Because why not?"],
  answer: 1,
  explanation: {
    en: "MSE is smooth and **differentiable everywhere** (MAE has a kink at 0), and squaring makes large errors count much more, so the model works hard to avoid them.",
    ar: "MSE دالة ناعمة **قابلة للاشتقاق في كل مكان** (أما MAE ففيها زاوية عند الصفر)، والتربيع يجعل الأخطاء الكبيرة أثقل فيحرص النموذج على تجنبها."
  } },
{ id: "mla-002", src: "KAUST Stage 2 2024 old theory exam Q16", topic: "losses", isCompilation: true,
  text: "What is the primary purpose of cross-entropy in the context of machine learning?",
  options: ["Maximize model accuracy", "Minimize the computational complexity", "Quantify the difference between predicted and actual probability distributions", "Normalize input features"],
  answer: 2,
  explanation: {
    en: "Cross-entropy is a **loss** that measures how far the predicted probability distribution is from the true one (the one-hot label). Training minimises it.",
    ar: "Cross-Entropy دالة **خسارة** تقيس بُعد توزيع الاحتمالات المتوقع عن التوزيع الحقيقي (التسمية one-hot)، والتدريب يقللها."
  } },
{ id: "mla-004", src: "Day 2 Sample Questions Q2", topic: "losses", isCompilation: true,
  text: "What does the logarithm in Cross-Entropy Loss accomplish?",
  options: ["Makes the math look fancy", "Heavily penalizes confident wrong predictions", "Converts probabilities to classes", "Speeds up training"],
  answer: 1,
  explanation: {
    en: "With $-\\log(\\hat p)$, the loss grows without limit as the predicted probability of the true class approaches 0, so **confident wrong predictions are punished very heavily**.",
    ar: "مع $-\\log(\\hat p)$ تزيد الخسارة بلا حد كلما اقترب احتمال الفئة الصحيحة من 0، فـ **التوقعات الخاطئة الواثقة تُعاقب بشدة**."
  } },
{ id: "mla-003", src: "KAUST Stage 2 2024 old theory exam Q21", topic: "losses", isCompilation: true,
  text: "What is a key difference between binary cross-entropy and categorical cross-entropy?",
  options: ["The number of classes", "The presence of a softmax activation function", "The range of possible values", "They are mathematically identical"],
  answer: 0,
  explanation: {
    en: "Binary cross-entropy is for **2 classes** (one sigmoid output); categorical cross-entropy is for **K > 2 classes** (softmax outputs). With K = 2 they give the same value.",
    ar: "Binary Cross-Entropy لـ **فئتين** (مخرج sigmoid واحد)، وCategorical Cross-Entropy لـ **أكثر من فئتين** (مخرجات softmax). ومع فئتين تعطيان نفس القيمة."
  } },
{ id: "mla-034", src: "KA_KAU Day 2 “tests your understanding” form Q11", topic: "losses", isCompilation: true,
  text: "A regression dataset has a few extreme outliers in the target. Which loss change most directly reduces sensitivity to those outliers?",
  options: ["Replace MSE with MAE", "Replace MSE with categorical cross-entropy", "Add a sigmoid to outputs", "Increase k in k-NN"],
  answer: 0,
  explanation: {
    en: "MSE **squares** the error, so one huge outlier error dominates the loss. MAE uses the absolute error (grows linearly), so outliers pull the model much less. Cross-entropy and sigmoid are for classification; k is a k-NN setting, not a loss.",
    ar: "MSE **يربّع** الخطأ، فخطأ واحد ضخم من قيمة شاذة يسيطر على الخسارة. أما MAE فيستخدم القيمة المطلقة (تزيد خطيًا) فتؤثر القيم الشاذة أقل بكثير. Cross-entropy وsigmoid للتصنيف، وk إعداد في k-NN وليس دالة خسارة."
  } },
{ id: "mla-035", src: "KA_KAU Day 2 “tests your understanding” form Q12", topic: "losses", isCompilation: true,
  text: "For a sample with true label y=1, which predicted probability is penalized most by binary cross-entropy?",
  options: ["ŷ = 0.80", "ŷ = 0.99", "ŷ = 0.51", "ŷ = 0.01"],
  answer: 3,
  explanation: {
    en: "For $y = 1$ the loss is $-\\log(\\hat y)$. It is largest when $\\hat y$ is smallest: $-\\ln(0.01) \\approx 4.61$, versus $0.67$ for 0.51, $0.22$ for 0.80 and $0.01$ for 0.99. A **confident wrong** prediction is punished the most.",
    ar: "عندما $y = 1$ تكون الخسارة $-\\log(\\hat y)$، وتكون أكبر ما يمكن عندما $\\hat y$ أصغر: $-\\ln(0.01) \\approx 4.61$ مقابل $0.67$ لـ 0.51 و$0.22$ لـ 0.80 و$0.01$ لـ 0.99. التوقع **الخاطئ الواثق** يُعاقب أكثر."
  } },
{ id: "mla-036", src: "KA_KAU Day 2 “tests your understanding” form Q13", topic: "losses", isCompilation: true,
  text: "In multiclass classification with one-hot labels, the categorical cross-entropy for a single example depends primarily on:",
  options: ["The average predicted probability across classes", "The probability assigned to the true class", "The difference between the top two probabilities", "The entropy of the predicted distribution regardless of label"],
  answer: 1,
  explanation: {
    en: "$L = -\\sum_k y_k \\log \\hat p_k$. With a one-hot label every term is 0 except the true class, so $L = -\\log \\hat p_{\\text{true}}$: only the probability given to the **true class** matters.",
    ar: "$L = -\\sum_k y_k \\log \\hat p_k$. مع تسمية one-hot كل الحدود صفر ما عدا الفئة الصحيحة، فتصبح $L = -\\log \\hat p_{\\text{true}}$: المهم فقط هو الاحتمال المعطى **للفئة الصحيحة**."
  } },
{ id: "mla-037", src: "KA_KAU Day 2 “tests your understanding” form Q14", topic: "losses", isCompilation: true,
  text: "A student insists MSE is fine for binary classification because it “still measures error.” What is the most accurate concern?",
  options: ["MSE cannot be optimized with gradient descent", "MSE is undefined for probabilities", "MSE does not strongly punish confident wrong probability predictions", "MSE requires softmax"],
  answer: 2,
  explanation: {
    en: "With MSE the error of a totally wrong prediction is at most $(1-0)^2 = 1$, so being confidently wrong is barely punished (and the gradients become tiny through the sigmoid). Cross-entropy's $-\\log$ grows without limit for confident mistakes. MSE can still be optimised with gradient descent.",
    ar: "مع MSE أقصى خطأ لتوقع خاطئ تمامًا هو $(1-0)^2 = 1$، فالخطأ الواثق لا يُعاقب بقوة (والتدرجات تصغر جدًا عبر sigmoid). أما $-\\log$ في Cross-entropy فتكبر بلا حد للأخطاء الواثقة. ويمكن تحسين MSE بالـ Gradient Descent عادي."
  } },
{ id: "mla-005", src: "KAUST Stage 2 2024 old theory exam Q6", topic: "linear", isCompilation: true,
  text: "How is the relationship between independent and dependent variables represented in Linear Regression?",
  options: ["Linear equation", "Quadratic equation", "Exponential equation", "Logarithmic equation"],
  answer: 0,
  explanation: {
    en: "Linear regression assumes a **linear equation**: $\\hat y = w^{\\mathsf T}x + b$ (one feature: $\\hat y = wx + b$).",
    ar: "الانحدار الخطي يفترض **معادلة خطية**: $\\hat y = w^{\\mathsf T}x + b$ (لميزة واحدة: $\\hat y = wx + b$)."
  } },
{ id: "mla-010", src: "KAUST Stage 2 2024 old theory exam Q30", topic: "linear", isCompilation: true,
  text: "Why do we use bias in the Linear equation?",
  options: ["To introduce randomness and improve model generalization", "To reduce the computational complexity of the model", "To offset any potential imbalance in the input data", "To allow the model to fit better to the training data by shifting the activation function"],
  answer: 3,
  explanation: {
    en: "Without the bias $b$, the line $y = wx$ must pass through the origin. The bias **shifts** the line (or the activation) up/down, so the model can fit the data better.",
    ar: "بدون الانحياز $b$ يجب أن يمر الخط $y = wx$ بنقطة الأصل. الانحياز **يزيح** الخط (أو دالة التفعيل) للأعلى أو للأسفل فيلائم النموذج البيانات بشكل أفضل."
  } },
{ id: "mla-006", src: "KAUST Stage 2 2024 old theory exam Q43", topic: "linear", isCompilation: true,
  text: "What is the range of possible values for the dependent variable in Linear Regression ?",
  options: ["[0, 1]", "(-∞, ∞)", "[1, ∞)", "[0, ∞)"],
  answer: 1,
  explanation: {
    en: "A linear function is not squashed, so the predicted value can be any real number: $(-\\infty, \\infty)$. (Logistic regression is the one limited to (0, 1).)",
    ar: "الدالة الخطية غير محصورة، فالقيمة المتوقعة قد تكون أي عدد حقيقي: $(-\\infty, \\infty)$. (الانحدار اللوجستي هو المحصور في (0, 1).)"
  } },
{ id: "mla-007", src: "KAUST Stage 2 2024 old theory exam Q35", topic: "linear", isCompilation: true,
  text: "What is the primary goal of Linear Regression?",
  options: ["Minimize Mean Squared Error", "Maximize Accuracy", "Optimize Precision", "Maximize Recall"],
  answer: 0,
  explanation: {
    en: "Linear regression finds the weights that **minimise the MSE** between predictions and targets. Accuracy, precision and recall are classification metrics.",
    ar: "الانحدار الخطي يبحث عن الأوزان التي **تقلل MSE** بين التوقعات والقيم الحقيقية. أما Accuracy وPrecision وRecall فمقاييس للتصنيف."
  } },
{ id: "mla-008", src: "KAUST Stage 2 2024 old theory exam Q54", topic: "linear", isCompilation: true,
  text: "How is the performance of a Linear Regression model typically evaluated?",
  options: ["Confusion Matrix", "ROC Curve", "Mean Squared Error", "F1 Score"],
  answer: 2,
  explanation: {
    en: "Regression predicts numbers, so we evaluate with error measures such as **MSE** (or MAE/RMSE). Confusion matrices, ROC and F1 are for classification.",
    ar: "الانحدار يتنبأ بأرقام فنقيّمه بمقاييس الخطأ مثل **MSE** (أو MAE وRMSE). أما مصفوفة الالتباس وROC وF1 فللتصنيف."
  } },
{ id: "mla-009", src: "KAUST Stage 2 2024 old theory exam Q24", topic: "linear", isCompilation: true,
  text: "The equation below is called:\n\n$$\\mathbf{A}^{\\mathsf T}\\mathbf{A}\\mathbf{x} = \\mathbf{A}^{\\mathsf T}\\mathbf{b}$$",
  options: ["Normal Equation", "Regression Equation", "Gradient Descent", "Matrix Inversion"],
  answer: 0,
  explanation: {
    en: "This is the **normal equation**. Solving it, $\\mathbf{x} = (\\mathbf{A}^{\\mathsf T}\\mathbf{A})^{-1}\\mathbf{A}^{\\mathsf T}\\mathbf{b}$, gives the least-squares weights of linear regression in one step (the closed-form solution).",
    ar: "هذه **المعادلة العادية (Normal Equation)**. حلها $\\mathbf{x} = (\\mathbf{A}^{\\mathsf T}\\mathbf{A})^{-1}\\mathbf{A}^{\\mathsf T}\\mathbf{b}$ يعطي أوزان الانحدار الخطي بالمربعات الصغرى مباشرة (حل مغلق)."
  } },
{ id: "mla-011", src: "KAUST Stage 2 2024 old theory exam Q60", topic: "linear", isCompilation: true,
  text: "When is it a great situation where Feature Engineering is recommended in Linear Regression?",
  options: ["When the data is linearly separable", "When the data is not linearly separable", "When the loss is generally low", "None of the Above"],
  answer: 1,
  explanation: {
    en: "A linear model can only draw straight lines/planes. If the pattern is **not linear**, engineered features (e.g. $x^2$, products of features) let the linear model capture it.",
    ar: "النموذج الخطي يرسم خطوطًا ومستويات مستقيمة فقط. إذا كان النمط **غير خطي** فإن ميزات جديدة (مثل $x^2$ أو حاصل ضرب ميزتين) تسمح للنموذج الخطي بالتقاطه."
  } },
{ id: "mla-038", src: "KA_KAU Day 2 “tests your understanding” form Q1", topic: "linear", isCompilation: true,
  text: "You increase the learning rate in Gradient Descent while keeping everything else fixed. What is the most direct effect?",
  options: ["Faster convergence with guaranteed stability", "Slower convergence", "Risk of divergence and overshooting the minimum", "Higher model accuracy"],
  answer: 2,
  explanation: {
    en: "A larger learning rate means bigger steps. If the steps are too big, the update jumps **over** the minimum and the loss can bounce or even grow (divergence). Faster convergence is possible, but stability is not guaranteed.",
    ar: "معدل تعلم أكبر يعني خطوات أكبر. إذا كبرت الخطوات أكثر من اللازم **تقفز** فوق الحد الأدنى وقد تتذبذب الخسارة أو تزيد (تباعد). قد يتسارع التقارب لكن الاستقرار غير مضمون."
  } },
{ id: "mla-039", src: "KA_KAU Day 2 “tests your understanding” form Q2", topic: "linear", isCompilation: true,
  text: "If the learning rate in Gradient Descent is extremely small, what will most likely happen?",
  options: ["The algorithm diverges", "The model overfits", "The algorithm converges very slowly", "The loss oscillates infinitely"],
  answer: 2,
  explanation: {
    en: "Each update moves the weights by $\\alpha \\nabla J$. With a tiny $\\alpha$ the steps are tiny, so it takes a very large number of iterations to reach the minimum: **very slow convergence**. Divergence and oscillation come from a learning rate that is too large.",
    ar: "كل تحديث يحرك الأوزان بمقدار $\\alpha \\nabla J$. مع $\\alpha$ صغير جدًا تكون الخطوات صغيرة جدًا فنحتاج عددًا ضخمًا من التكرارات للوصول للحد الأدنى: **تقارب بطيء جدًا**. التباعد والتذبذب يحدثان مع معدل تعلم كبير."
  } },
{ id: "mla-040", src: "KA_KAU Day 2 “tests your understanding” form Q3", topic: "linear", isCompilation: true,
  text: "Why is Gradient Descent preferred over the Normal Equation for very large datasets?",
  options: ["It guarantees a global minimum", "It does not require matrix inversion", "It does not use derivatives", "It works only for linear models"],
  answer: 1,
  explanation: {
    en: "The normal equation needs $(X^{\\mathsf T}X)^{-1}$, and inverting a $d \\times d$ matrix costs about $O(d^3)$ and a lot of memory. Gradient descent only needs repeated gradient steps, with **no matrix inversion**, so it scales to large data. It does use derivatives (the gradient).",
    ar: "المعادلة العادية تحتاج $(X^{\\mathsf T}X)^{-1}$، وعكس مصفوفة $d \\times d$ يكلف تقريبًا $O(d^3)$ وذاكرة كبيرة. أما Gradient Descent فيحتاج خطوات تدرج متكررة فقط **بدون عكس مصفوفة** فيناسب البيانات الكبيرة. وهو يستخدم المشتقات (التدرج)."
  } },
{ id: "mla-041", src: "KA_KAU Day 2 “tests your understanding” form Q4", topic: "linear", isCompilation: true,
  text: "What information does the gradient provide?",
  options: ["The value of the cost function", "The minimum cost", "The direction and rate of steepest increase of the cost", "B, C"],
  answer: 2,
  explanation: {
    en: "The gradient $\\nabla J$ points in the direction where the cost **increases fastest**, and its size tells how steep that increase is. That is why gradient descent moves in $-\\nabla J$. It does not give the cost value or the minimum cost, so \"B, C\" is wrong.",
    ar: "التدرج $\\nabla J$ يشير إلى الاتجاه الذي **تزيد فيه التكلفة بأسرع شكل**، وطوله يبين شدة هذه الزيادة؛ لذلك يتحرك Gradient Descent في اتجاه $-\\nabla J$. ولا يعطي قيمة التكلفة ولا أقل تكلفة، فخيار \"B, C\" خاطئ."
  },
  note: "In the form, the line “A) The value of the cost function” was pasted into the question title by mistake; it is shown only as option A here." },
{ id: "mla-042", src: "KA_KAU Day 2 “tests your understanding” form Q5", topic: "linear", isCompilation: true,
  text: "In the Normal Equation for linear regression, what is the role of (X^T)?",
  options: ["To calculate prediction errors", "To make matrix multiplication valid", "To scale the data", "To reduce noise"],
  answer: 1,
  explanation: {
    en: "In $w = (X^{\\mathsf T}X)^{-1}X^{\\mathsf T}y$, $X$ is $n \\times d$ and usually not square, so it cannot be inverted. Multiplying by $X^{\\mathsf T}$ gives the square $d \\times d$ matrix $X^{\\mathsf T}X$ and the $d \\times 1$ vector $X^{\\mathsf T}y$: the **shapes match** and the products are valid.",
    ar: "في $w = (X^{\\mathsf T}X)^{-1}X^{\\mathsf T}y$ تكون $X$ بحجم $n \\times d$ وغالبًا ليست مربعة فلا يمكن عكسها. الضرب في $X^{\\mathsf T}$ يعطي المصفوفة المربعة $X^{\\mathsf T}X$ بحجم $d \\times d$ والمتجه $X^{\\mathsf T}y$ بحجم $d \\times 1$، **فتتوافق الأبعاد** ويصح الضرب."
  } },
{ id: "mla-043", src: "KA_KAU Day 2 “tests your understanding” form Q6", topic: "linear", isCompilation: true,
  text: "“Normal Equation requires tuning hyperparameters like learning rate.” Which is correct?",
  options: ["True", "False", "True, but only if using L2 regularization", "True, but only for non-convex losses"],
  answer: 1,
  explanation: {
    en: "The normal equation is a **closed-form** solution: one calculation, no iterations, so there is **no learning rate** to tune. The learning rate belongs to gradient descent.",
    ar: "المعادلة العادية حل **مغلق**: حساب واحد بدون تكرارات، فلا يوجد **معدل تعلم** نضبطه. معدل التعلم خاص بـ Gradient Descent."
  } },
{ id: "mla-044", src: "KA_KAU Day 2 “tests your understanding” form Q9", topic: "linear", isCompilation: true,
  text: "You fit linear regression and notice predictions are consistently shifted upward by a constant across many samples. What is the most direct fix?",
  options: ["Increase λ in Ridge", "Add a bias term (column of ones)", "Switch loss from MSE to cross-entropy", "Replace gradient descent with k-NN"],
  answer: 1,
  explanation: {
    en: "A constant offset in every prediction is exactly what the **bias** $b$ corrects. In vector form we add a column of ones to $X$ (the \"bias trick\"), so the model learns that constant shift.",
    ar: "إزاحة ثابتة في كل التوقعات هي بالضبط ما يصححه **الانحياز** $b$. في الصيغة المتجهية نضيف عمودًا من الآحاد إلى $X$ (\"Bias trick\") فيتعلم النموذج هذه الإزاحة الثابتة."
  } },
{ id: "mla-045", src: "KA_KAU Day 2 “tests your understanding” form Q17", topic: "linear", isCompilation: true,
  text: "You implement linear regression using the Normal Equation. Which practical issue most directly limits it?",
  options: ["It cannot reach a global minimum", "It requires labels to be one-hot", "It involves matrix inversion that can be slow/unstable when (X^TX) is ill-conditioned", "It only works with non-linear models"],
  answer: 2,
  explanation: {
    en: "The normal equation needs $(X^{\\mathsf T}X)^{-1}$. Inverting is **slow** for many features ($\\approx O(d^3)$) and **numerically unstable** when $X^{\\mathsf T}X$ is ill-conditioned or singular (e.g. highly correlated features). For MSE it reaches the global minimum exactly.",
    ar: "المعادلة العادية تحتاج $(X^{\\mathsf T}X)^{-1}$. العكس **بطيء** مع ميزات كثيرة (تقريبًا $O(d^3)$) و**غير مستقر عدديًا** عندما تكون $X^{\\mathsf T}X$ سيئة التكييف أو منفردة (مثل ميزات مترابطة جدًا). ومع MSE تصل للحد الأدنى العام بالضبط."
  },
  note: "Part of the question text was covered by the browser's address bar in the screenshot; the hidden word reads “practical”." },
{ id: "mla-046", src: "KA_KAU Day 2 “tests your understanding” form Q18", topic: "linear", isCompilation: true,
  text: "You have d=10,000 features and n=500 samples. Which approach is most likely to be problematic due to computation scaling?",
  options: ["Logistic regression with gradient descent", "Linear regression with explicit computation", "Decision tree with max depth = 3", "Ridge regression with gradient descent"],
  answer: 1,
  explanation: {
    en: "\"Explicit computation\" is the normal equation: it must invert a $10{,}000 \\times 10{,}000$ matrix ($\\approx d^3 = 10^{12}$ operations). And with $n < d$, $X^{\\mathsf T}X$ is singular anyway. The gradient-descent methods and a shallow tree avoid this.",
    ar: "\"الحساب الصريح\" هو المعادلة العادية: يجب عكس مصفوفة $10{,}000 \\times 10{,}000$ (تقريبًا $d^3 = 10^{12}$ عملية). ومع $n < d$ تكون $X^{\\mathsf T}X$ منفردة أصلًا. أما طرق Gradient Descent والشجرة الضحلة فلا تواجه هذه المشكلة."
  } },
{ id: "mla-012", src: "Day 2 Sample Questions Q8", topic: "regularization", isCompilation: true,
  text: "What happens if you set λ = 0 in Ridge Regression?",
  options: ["The model explodes", "You get standard Linear Regression", "All weights become zero", "The matrix refuses to invert"],
  answer: 1,
  explanation: {
    en: "Ridge minimises $\\text{MSE} + \\lambda \\sum w_j^2$. With $\\lambda = 0$ the penalty disappears and you are left with **ordinary linear regression**.",
    ar: "Ridge يقلل $\\text{MSE} + \\lambda \\sum w_j^2$. وعندما $\\lambda = 0$ تختفي العقوبة ويبقى **الانحدار الخطي العادي**."
  } },
{ id: "mla-047", src: "KA_KAU Day 2 “tests your understanding” form Q7", topic: "regularization", isCompilation: true,
  text: "What is the primary role of the regularization parameter λ in Ridge and Lasso?",
  options: ["Increase model complexity", "Control the strength of the penalty", "Normalize features", "Select the loss function"],
  answer: 1,
  explanation: {
    en: "The loss is $J(w) = \\text{MSE} + \\lambda R(w)$. $\\lambda$ sets **how strongly** large weights are penalised: $\\lambda = 0$ is plain linear regression, a large $\\lambda$ forces small weights (simpler model).",
    ar: "الخسارة $J(w) = \\text{MSE} + \\lambda R(w)$. قيمة $\\lambda$ تحدد **قوة** معاقبة الأوزان الكبيرة: $\\lambda = 0$ انحدار خطي عادي، و$\\lambda$ كبيرة تجبر الأوزان أن تصغر (نموذج أبسط)."
  } },
{ id: "mla-048", src: "KA_KAU Day 2 “tests your understanding” form Q8", topic: "regularization", isCompilation: true,
  text: "Which model can shrink some coefficients exactly to zero?",
  options: ["Ridge only", "Lasso only", "Both Ridge and Lasso", "Neither; only decision trees do that"],
  answer: 1,
  explanation: {
    en: "**Lasso (L1)** penalises $|w|$; its diamond-shaped constraint makes the solution land on the axes, so some weights become **exactly 0** (automatic feature selection). Ridge (L2) shrinks weights toward 0 but almost never exactly to 0.",
    ar: "**Lasso (L1)** يعاقب $|w|$، وقيده على شكل معيّن يجعل الحل يقع على المحاور فتصبح بعض الأوزان **صفرًا تمامًا** (اختيار ميزات تلقائي). أما Ridge (L2) فيصغّر الأوزان نحو الصفر لكنها نادرًا ما تصبح صفرًا تمامًا."
  } },
{ id: "mla-049", src: "KA_KAU Day 2 “tests your understanding” form Q10", topic: "regularization", isCompilation: true,
  text: "You observe low training MSE but much higher validation MSE for linear regression. You increase λ in Ridge. What pattern is most likely (at least initially)?",
  options: ["Training MSE decreases, validation MSE decreases", "Training MSE increases, validation MSE decreases", "Training MSE decreases, validation MSE increases", "Training MSE stays the same, validation MSE stays the same"],
  answer: 1,
  explanation: {
    en: "Low train / high validation error means **overfitting**. A larger $\\lambda$ restricts the weights, so the model fits the training data a bit worse (**train MSE goes up**) but generalises better (**validation MSE goes down**), at least until $\\lambda$ becomes too large.",
    ar: "خطأ تدريب منخفض وخطأ تحقق مرتفع يعني **فرط تعلم**. زيادة $\\lambda$ تقيّد الأوزان فيلائم النموذج بيانات التدريب أقل قليلًا (**يزيد MSE التدريب**) لكنه يعمم أفضل (**ينخفض MSE التحقق**)، على الأقل حتى تصبح $\\lambda$ كبيرة جدًا."
  } },
{ id: "mla-013", src: "KAUST Stage 2 2024 old theory exam Q26", topic: "logistic", isCompilation: true,
  text: "What type of problem is Logistic Regression commonly used for?",
  options: ["Regression", "Classification", "Clustering", "Association"],
  answer: 1,
  explanation: {
    en: "Despite its name, logistic regression is a **classification** model: it outputs the probability of a class.",
    ar: "رغم اسمه، الانحدار اللوجستي نموذج **تصنيف**: يُخرج احتمال انتماء العينة لفئة."
  } },
{ id: "mla-014", src: "KAUST Stage 2 2024 old theory exam Q9", topic: "logistic", isCompilation: true,
  text: "How is logistic regression different from linear regression?",
  options: ["Linear regression is for classification, while logistic regression is for prediction.", "Linear regression is for prediction, while logistic regression is for classification.", "Both are the same.", "Logistic regression is only used for binary outcomes."],
  answer: 1,
  explanation: {
    en: "Linear regression predicts a continuous value; logistic regression passes the linear score through a sigmoid to get a probability for **classification**. (It can also be extended to many classes with softmax.)",
    ar: "الانحدار الخطي يتنبأ بقيمة مستمرة، أما اللوجستي فيمرر الناتج الخطي عبر sigmoid ليعطي احتمالًا لـ **التصنيف**. (ويمكن توسيعه لعدة فئات باستخدام softmax.)"
  } },
{ id: "mla-015", src: "KAUST Stage 2 2024 old theory exam Q23", topic: "logistic", isCompilation: true,
  text: "What is the activation function commonly used in Logistic Regression?",
  options: ["Sigmoid", "ReLU", "Tanh", "Softmax"],
  answer: 0,
  explanation: {
    en: "Logistic regression = linear score + **sigmoid**, which turns the score into a probability between 0 and 1.",
    ar: "الانحدار اللوجستي = ناتج خطي + **sigmoid** الذي يحوّل الناتج إلى احتمال بين 0 و1."
  } },
{ id: "mla-016", src: "Day 2 Sample Questions Q3", topic: "logistic", isCompilation: true,
  text: "What does the Sigmoid function do in Logistic Regression?",
  options: ["Squashes any number into the range (0, 1) for probability", "Makes the model S-shaped", "Fixes gradient descent", "Prevents overfitting"],
  answer: 0,
  explanation: {
    en: "$\\sigma(z) = \\dfrac{1}{1 + e^{-z}}$ squashes any real number into **(0, 1)**, so the output can be read as a probability.",
    ar: "$\\sigma(z) = \\dfrac{1}{1 + e^{-z}}$ تضغط أي عدد حقيقي إلى المدى **(0, 1)**، فيُقرأ الناتج كاحتمال."
  } },
{ id: "mla-017", src: "KAUST Stage 2 2024 old theory exam Q22", topic: "logistic", isCompilation: true,
  text: "What is the output of Logistic Regression interpreted as?",
  options: ["Probability", "Residuals", "Coefficients", "Variance"],
  answer: 0,
  explanation: {
    en: "The sigmoid output (between 0 and 1) is the **probability** that the sample belongs to the positive class, e.g. 0.8 → 80% likely.",
    ar: "ناتج sigmoid (بين 0 و1) هو **احتمال** أن تنتمي العينة للفئة الإيجابية، مثلًا 0.8 تعني 80%."
  } },
{ id: "mla-018", src: "KAUST Stage 2 2024 old theory exam Q19", topic: "logistic", isCompilation: true,
  text: "In which type of problems is the sigmoid function commonly used?",
  options: ["Regression", "Binary classification", "Multiclass classification", "Dimensionality reduction"],
  answer: 1,
  explanation: {
    en: "Sigmoid gives one probability for \"class 1\" vs \"class 0\", which is exactly **binary classification**. For many classes we use softmax.",
    ar: "sigmoid يعطي احتمالًا واحدًا لـ \"الفئة 1\" مقابل \"الفئة 0\"، وهذا هو **التصنيف الثنائي**. أما مع عدة فئات فنستخدم softmax."
  } },
{ id: "mla-022", src: "KAUST Stage 2 2024 old theory exam Q4", topic: "logistic", isCompilation: true,
  text: "In logistic regression, what is the output variable type?",
  options: ["Continuous", "Categorical", "Binary", "Both a and b"],
  answer: 2,
  explanation: {
    en: "In (standard, binary) logistic regression the target/output variable is **binary**: 0 or 1 (e.g. pass/fail). The model's raw output is a probability, which is thresholded into 0 or 1.",
    ar: "في الانحدار اللوجستي (الثنائي) يكون متغير الهدف **ثنائيًا**: 0 أو 1 (مثل ناجح/راسب). الناتج الخام احتمال ثم يُحوّل إلى 0 أو 1 بعتبة."
  },
  flag: "Binary is a special case of categorical, so \"Categorical\" (B) is also defensible; the solved source keys \"Binary\". Compare Q25 of the same exam, where the expected answer is \"Categorical\"." },
{ id: "mla-023", src: "KAUST Stage 2 2024 old theory exam Q25", topic: "logistic", isCompilation: true,
  text: "In Logistic Regression, the dependent variable is:",
  options: ["Continuous", "Categorical", "Discrete", "Ordinal"],
  answer: 1,
  explanation: {
    en: "The dependent (target) variable is a **class** — categorical (most often two classes, 0/1). It is not continuous, and the classes have no order.",
    ar: "المتغير التابع (الهدف) **فئة** — أي متغير فئوي (غالبًا فئتان 0/1)، وليس مستمرًا، ولا ترتيب بين الفئات."
  } },
{ id: "mla-024", src: "KAUST Stage 2 2024 exam — questions from WhatsApp Q2", topic: "logistic", isCompilation: true,
  text: "What is the range of possible values for the independent variable in logistic regression?",
  options: ["[0, 1]", "[0, ∞)", "(−∞, ∞)", "[−1, 1]"],
  answer: 2,
  explanation: {
    en: "The **independent** variables (the inputs/features) can be any real numbers: $(-\\infty, \\infty)$. Only the **output** probability is limited to [0, 1].",
    ar: "المتغيرات **المستقلة** (المدخلات) قد تكون أي عدد حقيقي: $(-\\infty, \\infty)$. فقط **الناتج** (الاحتمال) محصور بين 0 و1."
  } },
{ id: "mla-019", src: "KAUST Stage 2 2024 old theory exam Q28", topic: "logistic", isCompilation: true,
  text: "What is the primary purpose of the softmax function in machine learning?",
  options: ["Binary classification", "Multiclass classification", "Regression", "Dimensionality reduction"],
  answer: 1,
  explanation: {
    en: "Softmax turns K scores into K probabilities that sum to 1, so it is used for **multiclass classification** (it generalises the sigmoid).",
    ar: "softmax يحوّل K درجات إلى K احتمالات مجموعها 1، فيُستخدم لـ **التصنيف متعدد الفئات** (وهو تعميم لـ sigmoid)."
  } },
{ id: "mla-020", src: "KAUST Stage 2 2024 old theory exam Q8", topic: "logistic", isCompilation: true,
  text: "In the softmax function, what is the range of output values?",
  options: ["0 to 1", "-1 to 1", "-∞ to ∞", "0 to ∞"],
  answer: 0,
  explanation: {
    en: "Each softmax output is $\\dfrac{e^{z_i}}{\\sum_j e^{z_j}}$ — positive and at most 1 — so outputs lie between **0 and 1** and add up to 1.",
    ar: "كل مخرج softmax يساوي $\\dfrac{e^{z_i}}{\\sum_j e^{z_j}}$، فهو موجب ولا يتجاوز 1، أي بين **0 و1** ومجموع المخرجات 1."
  } },
{ id: "mla-025", src: "KAUST Stage 2 2024 old theory exam Q34", topic: "logistic", isCompilation: true,
  text: "How does the softmax function normalize the input values?",
  options: ["By taking the logarithm", "By applying the exponential function", "By dividing each value by the sum of all values", "By subtracting the mean"],
  answer: 2,
  explanation: {
    en: "Softmax first exponentiates each score, then **normalises by dividing each value by the sum of all of them**, so the outputs add up to 1: $\\sigma(z)_i = \\dfrac{e^{z_i}}{\\sum_j e^{z_j}}$.",
    ar: "softmax يرفع كل درجة للأس $e$ أولًا، ثم **يطبّعها بقسمة كل قيمة على مجموع القيم كلها** فيصبح المجموع 1: $\\sigma(z)_i = \\dfrac{e^{z_i}}{\\sum_j e^{z_j}}$."
  },
  flag: "Softmax uses both steps (exponential, then division by the sum). The source keys C, the normalising step; B describes the other half." },
{ id: "mla-026", src: "KAUST Stage 2 2024 old theory exam Q36 · KAUST Stage 2 2024 exam — questions from WhatsApp Q7", topic: "logistic", isCompilation: true,
  text: "In a neural network with multiple softmax output nodes, what is the relationship between the probabilities of these nodes?",
  options: ["Independent probabilities", "Dependent probabilities", "Mutually exclusive probabilities", "Constant probabilities"],
  answer: 1,
  explanation: {
    en: "Softmax outputs always **sum to 1**, so they depend on each other: if one probability goes up, the others must go down.",
    ar: "مخرجات softmax مجموعها دائمًا **1**، فهي مترابطة: إذا زاد احتمال واحد يجب أن تنقص البقية."
  } },
{ id: "mla-021", src: "KAUST Stage 2 2024 old theory exam Q29", topic: "logistic", isCompilation: true,
  text: "What does the argmax function return?",
  options: ["The maximum value in an array", "The index of the minimum value in an array", "The index of the maximum value in an array", "The sum of all array elements"],
  answer: 2,
  explanation: {
    en: "**argmax** returns the **position (index)** of the largest value, not the value itself — e.g. argmax([0.1, 0.7, 0.2]) = 1.",
    ar: "**argmax** يرجع **موقع (index)** أكبر قيمة وليس القيمة نفسها، مثلًا argmax([0.1, 0.7, 0.2]) = 1."
  } },
{ id: "mla-027", src: "KAUST Stage 2 2024 old theory exam Q14", topic: "logistic", isCompilation: true,
  text: "Consider the following output of the lines used in the softmax function shown in the following table. What will be the value of yhat when $\\hat y = \\operatorname{argmax}_i \\{z_i\\}$?\n\n$$\\begin{array}{c|ccc} & z_0 & z_1 & z_2 \\\\ \\hline i & 0 & 1 & 2 \\\\ & -3.05 & 1.46 & 2.6 \\end{array}$$",
  options: ["yhat = 2.6", "yhat = 1", "yhat = 2", "yhat = 1.46"],
  answer: 2,
  explanation: {
    en: "The largest score is $z_2 = 2.6$, and argmax returns its **index**: $\\hat y = 2$ (class 2). 2.6 is the value, not the index.",
    ar: "أكبر درجة هي $z_2 = 2.6$، وargmax يرجع **رقمها (index)**: $\\hat y = 2$. أما 2.6 فهي القيمة وليست الموقع."
  } },
{ id: "mla-028", src: "KAUST Stage 2 2024 old theory exam Q61", topic: "logistic", isCompilation: true,
  text: "In which context is the argmax function often used in machine learning?",
  options: ["Image processing", "Natural language processing", "Model evaluation", "Clustering"],
  answer: 0,
  explanation: {
    en: "argmax picks the predicted class from a classifier's scores — e.g. in **image classification** the class with the highest probability is the prediction.",
    ar: "argmax يختار الفئة المتوقعة من درجات المصنف، مثلًا في **تصنيف الصور** تكون الفئة ذات أعلى احتمال هي التوقع."
  },
  flag: "argmax is used for classification in general (image classification, NLP, …), so more than one option is defensible; the solved source keys \"Image processing\"." },
{ id: "mla-050", src: "KA_KAU Day 2 “tests your understanding” form Q15", topic: "logistic", isCompilation: true,
  text: "Logistic regression applies sigmoid to (z=w^Tx) mainly to:",
  options: ["Force sparsity in weights", "Produce probabilities in (0,1)", "Remove the need for regularization", "Make the boundary always non-linear"],
  answer: 1,
  explanation: {
    en: "$z = w^{\\mathsf T}x$ can be any real number. The sigmoid $\\sigma(z) = \\frac{1}{1+e^{-z}}$ squashes it into **(0, 1)**, so it can be read as a probability. The decision boundary $w^{\\mathsf T}x = 0$ stays linear.",
    ar: "$z = w^{\\mathsf T}x$ قد تكون أي عدد حقيقي. دالة sigmoid $\\sigma(z) = \\frac{1}{1+e^{-z}}$ تحصرها في **(0, 1)** فنفسرها كاحتمال. وحد القرار $w^{\\mathsf T}x = 0$ يبقى خطيًا."
  } },
{ id: "mla-051", src: "KA_KAU Day 2 “tests your understanding” form Q16", topic: "logistic", isCompilation: true,
  text: "You switch from binary to 6-class classification. Which output + loss pairing is most appropriate?",
  options: ["Sigmoid + binary cross-entropy", "Linear + MSE", "Softmax + categorical cross-entropy", "Softmax + MAE"],
  answer: 2,
  explanation: {
    en: "For $K > 2$ mutually exclusive classes, **softmax** turns the 6 scores into probabilities that sum to 1, and **categorical cross-entropy** compares them with the one-hot label. Sigmoid + BCE is the 2-class version.",
    ar: "لأكثر من فئتين متنافيتين، **softmax** يحوّل الدرجات الست إلى احتمالات مجموعها 1، و**Categorical Cross-Entropy** يقارنها بالتسمية one-hot. أما Sigmoid + BCE فهي نسخة الفئتين."
  },
  note: "The form's answer key was cut off in the screenshot; the answer was checked independently." },
{ id: "mla-052", src: "KA_KAU Day 2 “tests your understanding” form Q36", topic: "logistic", isCompilation: true,
  text: "You need a model that gives feature-level signed weights that are easy to interpret, and you expect roughly linear relationships. Best choice?",
  options: ["RBF SVM", "k-NN", "Logistic/Linear regression", "Gradient boosting"],
  answer: 2,
  explanation: {
    en: "Linear models learn **one signed weight per feature**: the sign says the direction of the effect and the size its strength, which is easy to explain. This is listed as an advantage of linear models; they also fit roughly linear relationships. RBF SVM, k-NN and boosting give no such per-feature weights.",
    ar: "النماذج الخطية تتعلم **وزنًا بإشارة لكل ميزة**: الإشارة تبين اتجاه التأثير والحجم قوته، وهذا سهل التفسير، وهو من مزايا النماذج الخطية، كما أنها تناسب العلاقات الخطية تقريبًا. أما RBF SVM وk-NN وBoosting فلا تعطي أوزانًا لكل ميزة بهذا الشكل."
  } },
{ id: "mla-029", src: "Day 2 Sample Questions Q6", topic: "knn", isCompilation: true,
  text: "In k-NN with k=3, the 3 nearest neighbors are classes [A, A, B]. What's the prediction?",
  options: ["B", "A", "AB", "C"],
  answer: 1,
  explanation: {
    en: "k-NN classifies by **majority vote** of the k nearest neighbours: A, A, B → **A** (2 votes to 1).",
    ar: "k-NN يصنّف بـ **تصويت الأغلبية** بين أقرب k جيران: A وA وB ← **A** (صوتان مقابل صوت)."
  } },
{ id: "mla-030", src: "KAUST Stage 2 2024 exam — questions from WhatsApp Q13", topic: "knn", isCompilation: true,
  text: "Which model is non-parametric?",
  options: ["Decision tree fixed depth", "Logistic regression", "K-NN", "Linear SVM"],
  answer: 2,
  explanation: {
    en: "k-NN learns no fixed set of weights: it keeps the whole training set and compares new points with it, so it is **non-parametric**. Logistic regression and a linear SVM learn a fixed weight vector.",
    ar: "k-NN لا يتعلم مجموعة ثابتة من الأوزان، بل يحتفظ ببيانات التدريب كلها ويقارن بها النقاط الجديدة، فهو **غير بارامتري**. أما الانحدار اللوجستي وSVM الخطي فيتعلمان متجه أوزان ثابتًا."
  } },
{ id: "mla-053", src: "KA_KAU Day 2 “tests your understanding” form Q19", topic: "knn", isCompilation: true,
  text: "k-NN is called a “lazy learner” because it:",
  options: ["Learns weights during training", "Stores training data and does most work at prediction time", "Always converges faster than gradient descent", "Produces a single global parametric function"],
  answer: 1,
  explanation: {
    en: "k-NN has no real training step: it just **stores** the data. All the work (computing distances to every training point and voting) happens **when a prediction is requested**.",
    ar: "k-NN ليس فيه تدريب حقيقي: فقط **يخزن** البيانات. وكل العمل (حساب المسافات لكل نقاط التدريب ثم التصويت) يحدث **عند طلب التوقع**."
  } },
{ id: "mla-054", src: "KA_KAU Day 2 “tests your understanding” form Q20", topic: "knn", isCompilation: true,
  text: "You run k-NN with Euclidean distance on unscaled features (one feature ranges in thousands, another in decimals). Most likely outcome?",
  options: ["Neighbors are dominated by the large-scale feature", "The model becomes invariant to scaling automatically", "The model becomes linear", "The model always overfits regardless of k"],
  answer: 0,
  explanation: {
    en: "Euclidean distance adds squared differences. A difference of hundreds in the big feature swamps a difference of 0.1 in the small one, so neighbours are chosen almost only by the **large-scale feature**. That is why features are scaled before k-NN.",
    ar: "المسافة الإقليدية تجمع مربعات الفروق. فرق بالمئات في الميزة الكبيرة يطغى على فرق 0.1 في الصغيرة، فيُختار الجيران تقريبًا بحسب **الميزة ذات المقياس الكبير** فقط؛ لذلك نوحّد مقاييس الميزات قبل k-NN."
  },
  note: "Part of the question text was covered by the browser's address bar in the screenshot; the hidden words read “ds, another in de”." },
{ id: "mla-055", src: "KA_KAU Day 2 “tests your understanding” form Q21", topic: "knn", isCompilation: true,
  text: "Increasing feature dimensionality substantially while keeping sample size fixed most likely harms k-NN because:",
  options: ["The loss becomes non-convex", "Distances concentrate", "It forces coefficients to zero", "It breaks one-hot encoding"],
  answer: 1,
  explanation: {
    en: "In high dimensions (curse of dimensionality) the distances from a point to its nearest and farthest neighbours become almost equal (**distance concentration**), so \"nearest\" stops being meaningful and k-NN loses its signal.",
    ar: "في الأبعاد العالية (لعنة الأبعاد) تتقارب المسافة لأقرب جار ولأبعد جار حتى تصبح متساوية تقريبًا (**تركّز المسافات**)، فيفقد مفهوم \"الأقرب\" معناه ويضعف k-NN."
  } },
{ id: "mla-056", src: "KA_KAU Day 2 “tests your understanding” form Q40", topic: "knn", isCompilation: true,
  text: "You must choose between L1 and L2 distance for k-NN. Which scenario most directly supports using L1?",
  options: ["You want probability outputs summing to 1", "You want a maximum-margin classifier", "You want exact zeros in coefficients", "You want distance less dominated by one large coordinate difference"],
  answer: 3,
  explanation: {
    en: "L2 **squares** each coordinate difference, so one big difference dominates the distance. L1 (Manhattan) adds absolute differences, so a single large coordinate counts less. \"Exact zeros in coefficients\" is Lasso (L1 *regularization*), not L1 distance.",
    ar: "L2 **يربّع** فرق كل إحداثي، ففرق واحد كبير يسيطر على المسافة. أما L1 (مانهاتن) فيجمع القيم المطلقة للفروق، فيكون أثر الإحداثي الكبير أقل. و\"أصفار تامة في المعاملات\" خاصية Lasso (تنظيم L1) وليست مسافة L1."
  } },
{ id: "mla-057", src: "Your own question (chat screenshot) — practice", topic: "knn",
  text: "In k-NN, if the value of k is very large, does the model tend to overfit or underfit?",
  options: ["Overfitting", "Underfitting"],
  answer: 1,
  explanation: {
    en: "A large k averages over many neighbours, even far ones, so the decision boundary becomes very smooth; with k = n it predicts the majority class for every point. That is **underfitting**. A very small k (k = 1) follows the noise and overfits.",
    ar: "قيمة k كبيرة تعني أخذ رأي جيران كثيرين حتى البعيدين، فيصبح حد القرار ناعمًا جدًا؛ ومع k = n يتنبأ بالفئة الأكثر لكل النقاط. هذا **Underfitting**. أما k صغيرة جدًا (k = 1) فتتبع الضوضاء ويحدث Overfitting."
  } },
{ id: "mla-058", src: "KA_KAU Day 2 “tests your understanding” form Q22", topic: "svm", isCompilation: true,
  text: "For SVMs, the “margin” is best described as:",
  options: ["The probability difference between classes", "The distance from the boundary to the closest training points", "The number of support vectors", "The depth of the decision tree"],
  answer: 1,
  explanation: {
    en: "The margin is the gap between the decision boundary and the **closest training points** of each class (the support vectors). SVM chooses the boundary with the **widest** margin.",
    ar: "الهامش هو المسافة بين حد القرار و**أقرب نقاط التدريب** من كل فئة (المتجهات الداعمة). وSVM يختار الحد ذا الهامش **الأوسع**."
  } },
{ id: "mla-059", src: "KA_KAU Day 2 “tests your understanding” form Q23", topic: "svm", isCompilation: true,
  text: "In soft-margin SVM, increasing C typically causes:",
  options: ["More tolerance to misclassification, larger margin", "Less penalty on violations, smoother boundary", "Stronger penalty on violations, potentially smaller margin", "Automatic switch to RBF kernel"],
  answer: 2,
  explanation: {
    en: "C multiplies the penalty for points inside the margin or misclassified. A **larger C** punishes violations more, so the SVM tries to classify every training point correctly and accepts a **narrower margin** (closer to hard margin, more risk of overfitting). A small C allows violations and gives a wider margin.",
    ar: "C يضرب عقوبة النقاط داخل الهامش أو المصنفة خطأ. **C أكبر** يعاقب المخالفات أكثر، فيحاول SVM تصنيف كل نقاط التدريب صحيحًا ويقبل **هامشًا أضيق** (أقرب للهامش الصلب ومخاطرة أكبر بفرط التعلم). وC صغير يسمح بالمخالفات ويعطي هامشًا أوسع."
  } },
{ id: "mla-060", src: "KA_KAU Day 2 “tests your understanding” form Q24", topic: "svm", isCompilation: true,
  text: "You use an RBF-kernel SVM and significantly increase γ. What behavior is most likely?",
  options: ["Boundary becomes more localized and complex", "Boundary becomes strictly linear", "Margin must increase", "It becomes equivalent to Random Forest"],
  answer: 0,
  explanation: {
    en: "In the RBF kernel $K(x, x') = e^{-\\gamma\\lVert x - x'\\rVert^2}$, a large $\\gamma$ makes each point's influence very **local**. The boundary then bends around individual points: more complex, with a risk of overfitting. A small $\\gamma$ gives a smoother boundary.",
    ar: "في نواة RBF $K(x, x') = e^{-\\gamma\\lVert x - x'\\rVert^2}$ تجعل $\\gamma$ الكبيرة تأثير كل نقطة **محليًا** جدًا، فينحني الحد حول النقاط الفردية: أكثر تعقيدًا مع خطر فرط التعلم. و$\\gamma$ الصغيرة تعطي حدًا أنعم."
  } },
{ id: "mla-061", src: "KA_KAU Day 2 “tests your understanding” form Q25", topic: "svm", isCompilation: true,
  text: "The kernel trick most directly enables:",
  options: ["Exact feature selection like Lasso", "Implicit high-dimensional feature mapping via inner products", "Faster k-NN search in high dimensions", "Removing the need for scaling features"],
  answer: 1,
  explanation: {
    en: "Mapping inputs with $\\phi(x)$ to a high-dimensional space is expensive. A kernel computes the inner product $K(x, x') = \\phi(x)^{\\mathsf T}\\phi(x')$ directly, so the SVM works in that space **without ever computing** $\\phi(x)$.",
    ar: "تحويل المدخلات بـ $\\phi(x)$ إلى فضاء عالي الأبعاد مكلف. النواة تحسب الضرب الداخلي $K(x, x') = \\phi(x)^{\\mathsf T}\\phi(x')$ مباشرة، فيعمل SVM في ذلك الفضاء **دون حساب** $\\phi(x)$ أبدًا."
  } },
{ id: "mla-062", src: "KA_KAU Day 2 “tests your understanding” form Q37", topic: "svm", isCompilation: true,
  text: "You suspect a non-linear boundary with limited feature engineering, and dataset is moderate-sized. Best direct choice?",
  options: ["Linear regression with MSE", "Logistic regression without sigmoid", "SVM with RBF kernel", "Normal Equation with L1 penalty"],
  answer: 2,
  explanation: {
    en: "The RBF kernel lets an SVM draw **non-linear** boundaries without hand-made features, and kernel SVMs work well on small-to-moderate datasets (they get slow on very large ones). The other choices are linear models.",
    ar: "نواة RBF تسمح لـ SVM برسم حدود **غير خطية** بدون هندسة ميزات يدوية، وSVM بالنواة يعمل جيدًا مع البيانات الصغيرة والمتوسطة (ويصبح بطيئًا مع الكبيرة جدًا). والخيارات الأخرى نماذج خطية."
  } },
{ id: "mla-032", src: "Day 2 Sample Questions Q4", topic: "trees", isCompilation: true,
  text: "A Decision Tree node has 100 samples: 60 Class A, 40 Class B. What is the Gini Impurity?",
  options: ["0.0 (Pure)", "0.48", "0.50", "0.24"],
  answer: 1,
  explanation: {
    en: "Gini $= 1 - \\sum p_k^2 = 1 - (0.6^2 + 0.4^2) = 1 - (0.36 + 0.16) = 0.48$.",
    ar: "Gini $= 1 - (0.6^2 + 0.4^2) = 1 - 0.52 = 0.48$."
  } },
{ id: "mla-031", src: "Day 2 Sample Questions Q5", topic: "trees", isCompilation: true,
  text: "You train 5 trees in a Random Forest. Their predictions are [1, 0, 1, 1, 0]. What's the final prediction (classification)?",
  options: ["0", "1", "0.6", "Error: trees are fighting"],
  answer: 1,
  explanation: {
    en: "For classification a Random Forest takes a **majority vote**: three trees say 1 and two say 0, so the prediction is **1**. (0.6 would be the average, used for regression.)",
    ar: "في التصنيف تأخذ الغابة العشوائية **تصويت الأغلبية**: ثلاث أشجار تقول 1 واثنتان 0، فالتوقع **1**. (أما 0.6 فهو المتوسط ويُستخدم في الانحدار.)"
  } },
{ id: "mla-033", src: "Day 2 Sample Questions Q7", topic: "trees", isCompilation: true,
  text: "In Gradient Boosting, what does each new tree learn?",
  options: ["The original data", "The residual errors of previous trees", "Random patterns", "How to be better than Random Forest"],
  answer: 1,
  explanation: {
    en: "Gradient boosting builds trees **sequentially**: each new tree is trained on the **residual errors** of the trees so far, correcting their mistakes.",
    ar: "Gradient Boosting يبني الأشجار **بالتتابع**: كل شجرة جديدة تتدرب على **الأخطاء المتبقية (residuals)** من الأشجار السابقة لتصحيحها."
  } },
{ id: "mla-063", src: "KA_KAU Day 2 “tests your understanding” form Q28", topic: "trees", isCompilation: true,
  text: "A decision tree fits training data almost perfectly but test performance is poor. Most direct fix within trees?",
  options: ["Increase learning rate", "Limit maximum depth / apply stopping criteria", "Switch from MSE to cross-entropy", "Increase γ"],
  answer: 1,
  explanation: {
    en: "A tree that grows until every leaf is pure memorises the training data (overfitting). **Limiting depth** or using stopping/pruning rules (e.g. a minimum number of samples per leaf) makes the tree simpler. Learning rate and γ are not decision-tree settings.",
    ar: "الشجرة التي تنمو حتى تصبح كل ورقة نقية تحفظ بيانات التدريب (فرط تعلم). **تحديد العمق** أو قواعد الإيقاف والتقليم (مثل أقل عدد عينات في الورقة) يجعل الشجرة أبسط. ومعدل التعلم وγ ليسا من إعدادات شجرة القرار."
  } },
{ id: "mla-064", src: "KA_KAU Day 2 “tests your understanding” form Q30", topic: "trees", isCompilation: true,
  text: "Random Forest improves over a single tree mainly by:",
  options: ["Reducing variance via averaging many de-correlated trees", "Reducing bias by fitting residuals sequentially", "Maximizing margin", "Converting the model into linear regression"],
  answer: 0,
  explanation: {
    en: "Single trees are unstable (**high variance**). A random forest trains many trees on bootstrap samples with random feature subsets (so they are de-correlated) and **averages/votes**, which cancels much of the variance. Fitting residuals sequentially is boosting.",
    ar: "الشجرة الواحدة غير مستقرة (**تباين عالٍ**). الغابة العشوائية تدرّب أشجارًا كثيرة على عينات bootstrap ومجموعات ميزات عشوائية (فتكون غير مترابطة) ثم **تأخذ المتوسط أو التصويت**، فيلغي ذلك جزءًا كبيرًا من التباين. أما ملاءمة البواقي بالتتابع فهي Boosting."
  } },
{ id: "mla-065", src: "KA_KAU Day 2 “tests your understanding” form Q31", topic: "trees", isCompilation: true,
  text: "You want to reduce overfitting in a Random Forest without changing the model family. Which change is most likely to help?",
  options: ["Increase C", "Increase γ", "Reduce max depth of individual trees", "Replace bootstrapping with full data for each tree"],
  answer: 2,
  explanation: {
    en: "Shallower trees are simpler, so each one overfits less. Using the full data for every tree would make the trees more alike (less de-correlated), and C and γ are SVM hyperparameters.",
    ar: "الأشجار الأقل عمقًا أبسط فيقل فرط التعلم في كل منها. أما استخدام كل البيانات لكل شجرة فيجعل الأشجار متشابهة (أقل استقلالًا)، وC وγ معاملات خاصة بـ SVM."
  } },
{ id: "mla-066", src: "KA_KAU Day 2 “tests your understanding” form Q32", topic: "trees", isCompilation: true,
  text: "Gradient Boosting differs from bagging because it:",
  options: ["Trains models independently and averages them", "Trains models sequentially to correct previous errors", "Requires a closed-form solution", "Works only for classification"],
  answer: 1,
  explanation: {
    en: "Bagging (e.g. random forest) trains trees **independently** and averages them. Boosting trains trees **one after another**, each new tree fixing the errors of the ones before it. It works for regression and classification.",
    ar: "Bagging (مثل الغابة العشوائية) يدرّب الأشجار **مستقلة** ثم يأخذ المتوسط. أما Boosting فيدرّبها **واحدة بعد الأخرى**، وكل شجرة جديدة تصحح أخطاء ما قبلها، ويعمل للانحدار والتصنيف."
  } },
{ id: "mla-067", src: "KA_KAU Day 2 “tests your understanding” form Q33", topic: "trees", isCompilation: true,
  text: "In gradient boosting with squared error loss, the next tree is most directly trained to predict:",
  options: ["The original labels y", "The current predictions ŷ", "The residuals", "The feature means"],
  answer: 2,
  explanation: {
    en: "For $L = \\frac12(y - \\hat y)^2$ the negative gradient is $y - \\hat y$, the **residual**. Each new tree is fitted to these residuals, which is gradient descent in function space.",
    ar: "مع $L = \\frac12(y - \\hat y)^2$ يكون سالب التدرج $y - \\hat y$ وهو **الباقي (residual)**. كل شجرة جديدة تُدرَّب على هذه البواقي، وهذا Gradient Descent في فضاء الدوال."
  } },
{ id: "mla-068", src: "KA_KAU Day 2 “tests your understanding” form Q34", topic: "trees", isCompilation: true,
  text: "You increase the learning rate in gradient boosting while keeping the number of trees large. Most likely risk?",
  options: ["Guaranteed better generalization", "Divergence is impossible in boosting", "Overfitting or unstable updates due to overly large steps", "The model becomes equivalent to k-NN"],
  answer: 2,
  explanation: {
    en: "The learning rate (shrinkage) scales how much each tree adds. With big steps and many trees, the ensemble fits the training data (and its noise) too aggressively and the updates can overshoot: **overfitting / instability**. Usually a small learning rate is paired with many trees.",
    ar: "معدل التعلم (shrinkage) يحدد مقدار ما تضيفه كل شجرة. مع خطوات كبيرة وأشجار كثيرة يلائم النموذج بيانات التدريب (وضوضاءها) بعدوانية وقد تتجاوز التحديثات الهدف: **فرط تعلم أو عدم استقرار**. وعادة نستخدم معدل تعلم صغيرًا مع أشجار كثيرة."
  } },
{ id: "mla-069", src: "KA_KAU Day 2 “tests your understanding” form Q35", topic: "trees", isCompilation: true,
  text: "Which pairing best matches the common effect of bagging vs boosting?",
  options: ["Bagging reduces bias; boosting reduces variance", "Bagging reduces variance; boosting reduces bias", "Both primarily reduce bias", "Both primarily reduce variance"],
  answer: 1,
  explanation: {
    en: "Bagging averages many independent high-variance models, which mainly **reduces variance**. Boosting adds models that fix the remaining errors, which mainly **reduces bias**.",
    ar: "Bagging يأخذ متوسط نماذج مستقلة عالية التباين فيقلل **التباين** أساسًا. أما Boosting فيضيف نماذج تصحح الأخطاء المتبقية فيقلل **الانحياز** أساسًا."
  } },
{ id: "mla-070", src: "KA_KAU Day 2 “tests your understanding” form Q38", topic: "trees", isCompilation: true,
  text: "You retrain a single deep decision tree on slightly different samples and get very different predictions, while a random forest remains stable. Best interpretation?",
  options: ["The single tree has higher variance", "The random forest has higher variance", "The single tree has higher bias", "The random forest is always underfitting"],
  answer: 0,
  explanation: {
    en: "Predictions that change a lot when the training sample changes slightly are the definition of **high variance**. Deep trees have it; averaging many trees (random forest) makes the result stable.",
    ar: "تغيّر التوقعات كثيرًا عند تغيير عينة التدريب قليلًا هو تعريف **التباين العالي**. الأشجار العميقة لديها ذلك، وأخذ متوسط أشجار كثيرة (الغابة العشوائية) يجعل النتيجة مستقرة."
  } },
{ id: "mla-071", src: "KA_KAU Day 2 “tests your understanding” form Q39", topic: "trees", isCompilation: true,
  text: "“No Free Lunch” most directly implies:",
  options: ["One algorithm is universally best if tuned well", "You should validate across multiple model families", "Trees always beat linear models", "Cross-entropy always beats MSE"],
  answer: 1,
  explanation: {
    en: "The No Free Lunch theorem says **no single algorithm is best for every problem**. So in practice you try several model families and compare them on validation data.",
    ar: "نظرية No Free Lunch تقول إنه **لا توجد خوارزمية واحدة هي الأفضل لكل المسائل**؛ لذلك نجرّب عدة أنواع من النماذج ونقارنها على بيانات التحقق."
  } }
  ]
};
