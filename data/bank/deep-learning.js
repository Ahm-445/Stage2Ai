/*
 * Stage 2 · Day 3 – Fundamentals of Deep Learning (اليوم 3 – أساسيات التعلم العميق) — question bank
 * Source of truth for the order and scope: the KAUST Academy 2026 "Introduction to AI" Stage 2 slides (Day 1–4).
 * ------------------------------------------------------------
 * HOW TO ADD A QUESTION: copy one object below and edit it.
 *   id          unique, never reuse (progress & bookmarks are stored by id) — next free: dl-029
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
window.QUESTION_BANK["deep-learning"] = {
  title: "Day 3 – Fundamentals of Deep Learning",
  lessons: [],
  topics: [
    { id: "dl-intro", title: "Why deep learning" },
    { id: "neuron", title: "Neurons & layers" },
    { id: "activation", title: "Activation functions" },
    { id: "training", title: "Batches & epochs" },
    { id: "optimizers", title: "Optimizers" },
    { id: "design", title: "Network design" }
  ],
  questions: [
{ id: "dl-001", src: "Day 3 sample questions (4_5996709754733337598.pdf) Q1", topic: "dl-intro", isCompilation: true,
  text: "What are the three main factors that enabled the recent success of deep learning?",
  options: ["Better hardware, more researchers, and government funding", "More data, faster compute, and better algorithms", "Larger companies, better software, and cloud computing", "Neural networks, backpropagation, and GPUs"],
  answer: 1,
  explanation: {
    en: "The slides' \"Why now?\": the ideas are old, but **more data**, **faster compute (GPUs)** and **better algorithms** made deep learning work.",
    ar: "في الشرائح \"لماذا الآن؟\": الأفكار قديمة، لكن **بيانات أكثر** و**حوسبة أسرع (GPU)** و**خوارزميات أفضل** جعلت التعلم العميق ينجح."
  } },
{ id: "dl-002", src: "KAUST Stage 2 2024 old theory exam Q62", topic: "neuron", isCompilation: true,
  text: "Assume a simple NN model with 3 neurons and inputs= 1,2,3. The weights to the input features are 4,5 and 6 respectively. Assume the activation function is f(x) = 4*x. What will be the output ?",
  options: ["32", "64", "96", "128"],
  answer: 3,
  explanation: {
    en: "1. Weighted sum: $z = 1\\cdot4 + 2\\cdot5 + 3\\cdot6 = 4 + 10 + 18 = 32$\n2. Activation: $f(32) = 4 \\times 32 = 128$",
    ar: "1. المجموع الموزون: $z = 4 + 10 + 18 = 32$\n2. دالة التفعيل: $f(32) = 4 \\times 32 = 128$"
  } },
{ id: "dl-003", src: "KAUST Stage 2 2024 exam — questions from WhatsApp Q8", topic: "neuron", isCompilation: true,
  text: "Neuron with inputs [2, −1, 3], weights [0.5, 4, −1.5], bias = 2, ReLU activation. What is the output?",
  options: ["2", "−5.5", "0", "−7.5"],
  answer: 2,
  explanation: {
    en: "1. $z = 2(0.5) + (-1)(4) + 3(-1.5) + 2 = 1 - 4 - 4.5 + 2 = -5.5$\n2. ReLU: $\\max(0, -5.5) = 0$",
    ar: "1. $z = 1 - 4 - 4.5 + 2 = -5.5$\n2. ReLU: $\\max(0, -5.5) = 0$"
  } },
{ id: "dl-004", src: "KAUST Stage 2 2024 exam — questions from WhatsApp Q10", topic: "neuron", isCompilation: true,
  text: "Neuron with Inputs [10, −5], Weights [0.1, 0.2], Bias = −1, Sigmoid activation. What is the output?",
  options: ["0.26", "0.73", "0.5", "−1"],
  answer: 0,
  explanation: {
    en: "1. $z = 10(0.1) + (-5)(0.2) - 1 = 1 - 1 - 1 = -1$\n2. $\\sigma(-1) = \\dfrac{1}{1 + e^{1}} \\approx 0.269$, closest to 0.26. (0.73 is $\\sigma(+1)$, and a sigmoid can never output −1.)",
    ar: "1. $z = 1 - 1 - 1 = -1$\n2. $\\sigma(-1) = \\dfrac{1}{1 + e} \\approx 0.269$ وأقرب خيار 0.26. (أما 0.73 فهي $\\sigma(+1)$، والـ sigmoid لا يعطي −1 أبدًا.)"
  },
  note: "σ(−1) = 0.2689…, which rounds to 0.27; the option shows 0.26." },
{ id: "dl-024", src: "Telegram quiz poll (course channel) 5", topic: "neuron", isCompilation: true,
  text: "In a fully connected layer represented as Z = Wx + b, what does each row of matrix W correspond to?",
  options: ["One training sample", "One feature from the dataset", "One layer in the network", "One neuron’s weights"],
  answer: 3,
  explanation: {
    en: "If the layer has $m$ neurons and $n$ inputs, $W$ is $m \\times n$. Row $i$ multiplies the input vector $x$ to give $z_i$, so **each row holds one neuron's weights** (one column per input feature).",
    ar: "إذا كان في الطبقة $m$ عصبون و$n$ مدخل فإن $W$ بحجم $m \\times n$. الصف $i$ يُضرب في متجه المدخلات $x$ ليعطي $z_i$، فـ **كل صف يحمل أوزان عصبون واحد** (عمود لكل ميزة مدخلة)."
  } },
{ id: "dl-005", src: "KAUST Stage 2 2024 old theory exam Q5 · Q10 · KAUST Stage 2 2024 old theory exam Q10", topic: "activation", isCompilation: true,
  text: "What is the primary purpose of activation functions in neural networks?",
  options: ["Control the learning rate", "Introduce non-linearity to the model", "Determine the number of layers", "Define the number of neurons in a layer"],
  answer: 1,
  explanation: {
    en: "Activation functions add **non-linearity**. Without them, the whole network collapses into one linear function and cannot learn complex patterns.",
    ar: "دوال التفعيل تضيف **اللاخطية**. بدونها تصبح الشبكة كلها دالة خطية واحدة ولا تستطيع تعلم الأنماط المعقدة."
  } },
{ id: "dl-010", src: "Day 3 sample questions (4_5996709754733337598.pdf) Q2", topic: "activation", isCompilation: true,
  text: "Without activation functions, stacking multiple linear layers results in:",
  options: ["A more powerful model with deeper representations", "Faster training due to simpler gradients", "A single equivalent linear transformation", "Better generalization on test data"],
  answer: 2,
  explanation: {
    en: "A linear layer of a linear layer is still linear: $W_2(W_1x + b_1) + b_2 = Wx + b$. Stacking linear layers without activations gives **one equivalent linear transformation**.",
    ar: "طبقة خطية فوق طبقة خطية تبقى خطية: $W_2(W_1x + b_1) + b_2 = Wx + b$. فتكديس طبقات خطية بدون تفعيل يساوي **تحويلًا خطيًا واحدًا**."
  } },
{ id: "dl-006", src: "KAUST Stage 2 2024 old theory exam Q55", topic: "activation", isCompilation: true,
  text: "What does the ReLU stand for?",
  options: ["Random Exponential Linear Unit", "Rectified Exponential Logarithmic Unit", "Rectified Linear Unit", "Randomized Exponential Logarithmic Unit"],
  answer: 2,
  explanation: {
    en: "ReLU = **Rectified Linear Unit**: $f(x) = \\max(0, x)$.",
    ar: "ReLU = **Rectified Linear Unit**: ‏$f(x) = \\max(0, x)$."
  } },
{ id: "dl-007", src: "KAUST Stage 2 2024 old theory exam Q15", topic: "activation", isCompilation: true,
  text: "What happens when the input to the ReLU activation function is negative?",
  options: ["Output is set to zero", "Output is set to one", "Output becomes negative", "Output remains unchanged"],
  answer: 0,
  explanation: {
    en: "ReLU $= \\max(0, x)$: negative inputs become **0**, positive inputs pass unchanged.",
    ar: "ReLU $= \\max(0, x)$: المدخل السالب يصبح **0**، والموجب يمر كما هو."
  } },
{ id: "dl-008", src: "KAUST Stage 2 2024 old theory exam Q7", topic: "activation", isCompilation: true,
  text: "Which one of these plots represents a ReLU activation function?",
  image: "data/stage-2/img/activation-plots.png", imageAlt: "Four activation function plots: (a) S-curve from 0 to 1, (b) S-curve from −1 to 1, (c) zero for negative x then a straight rising line, (d) a small negative slope for negative x then a straight rising line",
  options: ["a", "b", "c", "d"],
  answer: 2,
  explanation: {
    en: "ReLU is **flat at 0 for negative x** and a straight line $y = x$ for positive x: plot **(c)**. (a) is sigmoid, (b) is tanh, (d) is Leaky ReLU (small slope for x < 0).",
    ar: "ReLU **ثابت عند 0 للقيم السالبة** وخط مستقيم $y = x$ للموجبة: الرسم **(c)**. أما (a) فهو sigmoid، و(b) tanh، و(d) Leaky ReLU (ميل صغير عندما x < 0)."
  } },
{ id: "dl-009", src: "KAUST Stage 2 2024 old theory exam Q53", topic: "activation", isCompilation: true,
  text: "Which one of these plots represents a Sigmoid activation function?",
  image: "data/stage-2/img/activation-plots.png", imageAlt: "Four activation function plots: (a) S-curve from 0 to 1, (b) S-curve from −1 to 1, (c) zero for negative x then a straight rising line, (d) a small negative slope for negative x then a straight rising line",
  options: ["a", "b", "c", "d"],
  answer: 0,
  explanation: {
    en: "Sigmoid is an **S-curve between 0 and 1** (0.5 at x = 0): plot **(a)**. Plot (b) has the same S-shape but goes from −1 to 1 — that is tanh.",
    ar: "sigmoid **منحنى على شكل S بين 0 و1** (يساوي 0.5 عند x = 0): الرسم **(a)**. أما (b) فنفس الشكل لكن من −1 إلى 1 — وهو tanh."
  } },
{ id: "dl-012", src: "KAUST Stage 2 2024 old theory exam Q45 · KAUST Stage 2 2024 exam — questions from WhatsApp Q3", topic: "activation", isCompilation: true,
  text: "The maximum value of the derivative of the sigmoid function is:",
  options: ["1", "0.25", "0.1", "0.5"],
  answer: 1,
  explanation: {
    en: "$\\sigma'(x) = \\sigma(x)\\,(1 - \\sigma(x))$. It is largest at $x = 0$, where $\\sigma = 0.5$: $0.5 \\times 0.5 = 0.25$. Such small gradients, multiplied over many layers, cause vanishing gradients.",
    ar: "$\\sigma'(x) = \\sigma(x)(1 - \\sigma(x))$، وأكبر قيمة عند $x = 0$ حيث $\\sigma = 0.5$: ‏$0.5 \\times 0.5 = 0.25$. وهذه المشتقات الصغيرة عند ضربها عبر طبقات كثيرة تسبب تلاشي التدرج."
  } },
{ id: "dl-011", src: "KAUST Stage 2 2024 old theory exam Q18 · KAUST Stage 2 2024 exam — questions from WhatsApp Q6", topic: "activation", isCompilation: true,
  text: "What is the main benefit of using the ReLU activation function in neural networks?",
  options: ["Helps prevent the vanishing gradient problem", "Generates non-smooth outputs", "Applicable for binary classification exclusively", "Reduces the risk of overfitting"],
  answer: 0,
  explanation: {
    en: "For positive inputs ReLU's gradient is exactly **1** (sigmoid's is at most 0.25), so gradients do not shrink layer after layer: ReLU **helps prevent vanishing gradients**. It is also cheap to compute.",
    ar: "مشتقة ReLU للقيم الموجبة تساوي **1** (أما sigmoid فأقصاها 0.25)، فلا تصغر التدرجات من طبقة لأخرى: ReLU **يساعد على منع تلاشي التدرج**، وهو سريع الحساب أيضًا."
  } },
{ id: "dl-025", src: "Telegram quiz poll (course channel) 4", topic: "activation", isCompilation: true,
  text: "what is the range of the derivative of the Sigmoid function ?",
  options: ["(-∞ , ∞)", "[0,1]", "(0,0.25]", "(0,0.5]"],
  answer: 2,
  explanation: {
    en: "$\\sigma'(z) = \\sigma(z)(1 - \\sigma(z))$. Since $\\sigma(z) \\in (0, 1)$, this product is always positive and is largest at $z = 0$: $0.5 \\times 0.5 = 0.25$. So the range is **(0, 0.25]**.",
    ar: "$\\sigma'(z) = \\sigma(z)(1 - \\sigma(z))$. وبما أن $\\sigma(z) \\in (0, 1)$ فالحاصل موجب دائمًا وأكبر قيمة له عند $z = 0$: $0.5 \\times 0.5 = 0.25$. إذن المدى **(0, 0.25]**."
  } },
{ id: "dl-013", src: "Day 3 sample questions (4_5996709754733337598.pdf) Q3", topic: "training", isCompilation: true,
  text: "You have 1,000 training samples and use a batch size of 50. How many training steps are in one epoch?",
  options: ["10", "20", "50", "1,000"],
  answer: 1,
  explanation: {
    en: "Steps per epoch = samples ÷ batch size $= 1000 / 50 = 20$.",
    ar: "عدد الخطوات في الـ epoch = عدد العينات ÷ حجم الدفعة $= 1000 / 50 = 20$."
  } },
{ id: "dl-015", src: "KAUST Stage 2 2024 old theory exam Q46", topic: "training", isCompilation: true,
  text: "You have 400 samples of data and your batch size is 32 How many iterations will it take to go through 1 epoch?",
  options: ["12", "13", "32", "23"],
  answer: 1,
  explanation: {
    en: "$400 / 32 = 12.5$: 12 full batches plus one last batch of 16 samples, so **13** iterations ($\\lceil 12.5 \\rceil$).",
    ar: "$400 / 32 = 12.5$: ‏12 دفعة كاملة ودفعة أخيرة فيها 16 عينة، إذن **13** تكرارًا (نقرّب للأعلى)."
  },
  note: "If the last incomplete batch is dropped (drop_last=True), it would be 12." },
{ id: "dl-014", src: "Day 3 sample questions (4_5996709754733337598.pdf) Q4", topic: "training", isCompilation: true,
  text: "Why do we shuffle the dataset between epochs?",
  options: ["To make training slower and more stable", "To ensure each batch has a diverse mix of samples and reduce bias", "To reduce memory usage", "To test the model’s robustness"],
  answer: 1,
  explanation: {
    en: "Shuffling every epoch gives each batch a **different, diverse mix** of samples, so the model does not learn the data order and the updates are less biased.",
    ar: "الخلط في كل epoch يعطي كل دفعة **خليطًا متنوعًا ومختلفًا** من العينات، فلا يتعلم النموذج ترتيب البيانات وتصبح التحديثات أقل انحيازًا."
  } },
{ id: "dl-026", src: "Telegram quiz poll (course channel) 6", topic: "training", isCompilation: true,
  text: "If batch size is doubled while dataset size is fixed, what happens to the number of parameter updates per epoch?",
  options: ["It doubles", "It stays the same", "It becomes unpredictable", "It is approximately halved"],
  answer: 3,
  explanation: {
    en: "One update per batch, so updates per epoch $= \\lceil N / B \\rceil$. Doubling $B$ **halves** this number (approximately, because of the last partial batch). Example: $N = 1000$: $B = 50 \\to 20$ updates, $B = 100 \\to 10$.",
    ar: "تحديث واحد لكل دفعة، فعدد التحديثات في الحقبة $= \\lceil N / B \\rceil$. مضاعفة $B$ **تنصّف** هذا العدد (تقريبًا بسبب الدفعة الأخيرة الناقصة). مثال: $N = 1000$: مع $B = 50$ يكون 20 تحديثًا، ومع $B = 100$ يكون 10."
  } },
{ id: "dl-018", src: "KAUST Stage 2 2024 old theory exam Q37 · KAUST Stage 2 2024 exam — questions from WhatsApp Q9", topic: "optimizers", isCompilation: true,
  text: "What is correct about stochastic gradient descent?",
  options: ["It does not require a learning rate parameter", "It guarantees convergence to the global minimum of the loss function", "It's an approximation of batch gradient descent", "It requires a fixed learning rate throughout training"],
  answer: 2,
  explanation: {
    en: "SGD estimates the full-data (batch) gradient from **one sample** (or a few), so it is a noisy **approximation of batch gradient descent**. It still needs a learning rate and gives no global-minimum guarantee.",
    ar: "SGD يقدّر تدرج البيانات كلها من **عينة واحدة** (أو قليلة)، فهو **تقريب للـ Batch GD** مع ضجيج. وما زال يحتاج معدل تعلم ولا يضمن الوصول للقيمة الصغرى العامة."
  } },
{ id: "dl-016", src: "KAUST Stage 2 2024 exam — questions from WhatsApp Q12", topic: "optimizers", isCompilation: true,
  text: "Which GD variant shows the noisiest convergence?",
  options: ["Batch GD", "Stochastic GD", "All similar", "Mini-batch GD"],
  answer: 1,
  explanation: {
    en: "**Stochastic GD** updates from a single sample, so each step's gradient is very noisy and the loss zig-zags. Batch GD is smooth; mini-batch is in between.",
    ar: "**Stochastic GD** يحدّث من عينة واحدة فيكون تدرج كل خطوة كثير الضجيج وتتعرج الخسارة. أما Batch GD فناعم، وMini-batch بينهما."
  } },
{ id: "dl-019", src: "Day 3 sample questions (4_5996709754733337598.pdf) Q5", topic: "optimizers", isCompilation: true,
  text: "What is the primary computational advantage of mini-batch gradient descent over stochastic gradient descent?",
  options: ["Better gradient estimates", "GPU parallelization of batch computations", "Lower memory usage", "Simpler implementation"],
  answer: 1,
  explanation: {
    en: "A mini-batch is processed as one matrix operation, which a **GPU parallelizes** well; SGD handles one sample at a time and cannot use that parallelism.",
    ar: "الدفعة الصغيرة تُعالج كعملية مصفوفات واحدة، و**الـ GPU يوازيها** بكفاءة، أما SGD فيعالج عينة واحدة كل مرة فلا يستفيد من التوازي."
  } },
{ id: "dl-020", src: "KAUST Stage 2 2024 old theory exam Q20 · KAUST Stage 2 2024 exam — questions from WhatsApp Q4 · KAUST Stage 2 2024 exam — questions from WhatsApp Q14", topic: "optimizers", isCompilation: true,
  text: "Gradient Descent with Momentum helps with what problems:",
  options: ["local minimum", "vanishing gradients", "Exploding gradients", "Global minimum"],
  answer: 0,
  explanation: {
    en: "Momentum keeps a moving average of past gradients, like a rolling ball with inertia: it can **roll through small local minima** and flat areas and it reduces zig-zagging in ravines. It does not fix vanishing or exploding gradients.",
    ar: "الزخم (Momentum) يحتفظ بمتوسط متحرك للتدرجات السابقة مثل كرة لها قصور ذاتي: **تتجاوز القيم الصغرى المحلية** والمناطق المسطحة ويقل التذبذب. ولا يعالج تلاشي أو انفجار التدرج."
  } },
{ id: "dl-021", src: "KAUST Stage 2 2024 old theory exam Q13 · KAUST Stage 2 2024 exam — questions from WhatsApp Q1", topic: "optimizers", isCompilation: true,
  text: "Which variant of gradient descent updates the model parameters based on a moving average of past gradients?",
  options: ["Batch Gradient Descent", "Stochastic Gradient Descent (SGD)", "Mini-batch Gradient Descent", "Adam Optimizer"],
  answer: 3,
  explanation: {
    en: "**Adam** keeps a moving average of past gradients (momentum, $m_t$) plus one of squared gradients ($v_t$). Batch, stochastic and mini-batch GD use only the current gradient.",
    ar: "**Adam** يحتفظ بمتوسط متحرك للتدرجات السابقة (الزخم $m_t$) وآخر لمربعاتها ($v_t$). أما Batch وSGD وMini-batch فتستخدم التدرج الحالي فقط."
  } },
{ id: "dl-017", src: "Day 3 sample questions (4_5996709754733337598.pdf) Q7", topic: "optimizers", isCompilation: true,
  text: "Adam optimizer combines which two techniques?",
  options: ["Batch normalization and dropout", "Momentum and adaptive learning rates", "L1 and L2 regularization", "Forward and backward passes"],
  answer: 1,
  explanation: {
    en: "Adam = **Momentum** (moving average of gradients) + **adaptive learning rates** per parameter (like RMSProp).",
    ar: "Adam = **الزخم** (متوسط متحرك للتدرجات) + **معدل تعلم متكيّف** لكل معامل (مثل RMSProp)."
  } },
{ id: "dl-022", src: "Day 3 sample questions (4_5996709754733337598.pdf) Q6", topic: "optimizers", isCompilation: true,
  text: "Consider parameters with consistently large gradients throughout training. In which optimizer will these parameters end up with the smallest effective learning rate after many steps?",
  options: ["SGD with momentum", "AdaGrad", "RMSProp", "All will have similar effective learning rates"],
  answer: 1,
  explanation: {
    en: "AdaGrad divides by the square root of the **sum of all past squared gradients**, which only grows. Large, persistent gradients make that sum huge, so the effective learning rate shrinks the most. RMSProp uses a decaying average, so it does not shrink forever.",
    ar: "AdaGrad يقسم على جذر **مجموع كل مربعات التدرجات السابقة**، وهذا المجموع يكبر دائمًا. مع تدرجات كبيرة ومستمرة يصبح ضخمًا فيصغر معدل التعلم الفعلي أكثر من غيره. أما RMSProp فيستخدم متوسطًا متناقصًا فلا يصغر للأبد."
  } },
{ id: "dl-027", src: "Telegram quiz poll (course channel) 2", topic: "optimizers", isCompilation: true,
  text: "AdaGrad modifies the learning rate for each parameter individually. What is the basis for this modification?",
  options: ["The sign of the gradient.", "The average of past gradients", "The randomness of the initialization", "The sum of squared past gradients"],
  answer: 3,
  explanation: {
    en: "AdaGrad keeps $G_t = \\sum_{\\tau \\le t} g_\\tau^2$ for each parameter and updates with $\\theta \\leftarrow \\theta - \\frac{\\alpha}{\\sqrt{G_t} + \\epsilon}\\, g_t$. Parameters with large past gradients get smaller steps. Because this **sum of squares** only grows, the learning rate keeps shrinking (RMSProp fixes this with a moving average).",
    ar: "AdaGrad يحتفظ لكل معامل بـ $G_t = \\sum_{\\tau \\le t} g_\\tau^2$ ويحدّث بـ $\\theta \\leftarrow \\theta - \\frac{\\alpha}{\\sqrt{G_t} + \\epsilon}\\, g_t$، فالمعاملات ذات التدرجات الكبيرة سابقًا تأخذ خطوات أصغر. ولأن **مجموع المربعات** يزيد دائمًا يستمر معدل التعلم بالتناقص (وRMSProp يعالج ذلك بالمتوسط المتحرك)."
  } },
{ id: "dl-028", src: "Telegram quiz poll (course channel) 3", topic: "optimizers", isCompilation: true,
  text: "If you set β1 = 0.0 in Adam, what does the algorithm behave like?",
  options: ["SGD with Momentum", "RMSProp", "Standard SGD", "Adagrad"],
  answer: 1,
  explanation: {
    en: "Adam = momentum ($\\beta_1$, average of gradients) + RMSProp ($\\beta_2$, average of squared gradients). With $\\beta_1 = 0$ the first moment is just the current gradient, $m_t = g_t$, so the update is $\\frac{g_t}{\\sqrt{\\hat v_t} + \\epsilon}$: **RMSProp** (with Adam's bias correction on $v$).",
    ar: "Adam = Momentum ($\\beta_1$، متوسط التدرجات) + RMSProp ($\\beta_2$، متوسط مربعات التدرجات). مع $\\beta_1 = 0$ تصبح اللحظة الأولى هي التدرج الحالي فقط $m_t = g_t$، فيكون التحديث $\\frac{g_t}{\\sqrt{\\hat v_t} + \\epsilon}$: أي **RMSProp** (مع تصحيح الانحياز لـ $v$ كما في Adam)."
  } },
{ id: "dl-023", src: "Day 3 sample questions (4_5996709754733337598.pdf) Q8", topic: "design", isCompilation: true,
  text: "If your input data has 50 features and you’re doing binary classification, what should be the size of the input and output layers?",
  options: ["Input: 50, Output: 2", "Input: 50, Output: 1", "Input: 1, Output: 50", "Input: 2, Output: 50"],
  answer: 1,
  explanation: {
    en: "Input layer = one neuron per feature (**50**). Binary classification needs **1** output neuron with a sigmoid giving P(class 1).",
    ar: "طبقة الإدخال = خلية لكل ميزة (**50**). والتصنيف الثنائي يحتاج خلية إخراج **واحدة** مع sigmoid تعطي احتمال الفئة 1."
  } }
  ]
};
