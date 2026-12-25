/*
 * Stage 2 · AI Labs – NumPy & PyTorch (المعمل – NumPy و PyTorch) — question bank
 * Source of truth for the order and scope: the KAUST Academy 2026 "Introduction to AI" Stage 2 slides (Day 1–4).
 * ------------------------------------------------------------
 * HOW TO ADD A QUESTION: copy one object below and edit it.
 *   id          unique, never reuse (progress & bookmarks are stored by id) — next free: lab-012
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
window.QUESTION_BANK["ai-labs"] = {
  title: "AI Labs – NumPy & PyTorch",
  lessons: [],
  topics: [
    { id: "numpy", title: "NumPy" },
    { id: "python", title: "Python" },
    { id: "tensors", title: "PyTorch tensors" },
    { id: "training-code", title: "PyTorch training loop" }
  ],
  questions: [
{ id: "lab-001", src: "KAUST Stage 2 2024 old theory exam Q2", topic: "numpy", isCompilation: true,
  text: "In Numpy, you cannot perform this operation A + B\nGiven that A's shape is (2, 3) and B's shape is (1, 3)",
  options: ["True", "False"],
  answer: 1,
  explanation: {
    en: "The statement is **false**: broadcasting stretches B's single row to (2, 3), so A + B works and gives a (2, 3) result.",
    ar: "العبارة **خاطئة**: الـ broadcasting يمدد الصف الوحيد في B إلى (2, 3)، فتنجح A + B وتعطي نتيجة (2, 3)."
  } },
{ id: "lab-002", src: "KAUST Stage 2 2024 old theory exam Q33", topic: "numpy", isCompilation: true,
  text: "Consider the following code:",
  code: "import numpy as np\na = np.random.randn(5, 6)\nb = np.random.randn(5, 1)\nc = a + b\n# What will be the shape of c?",
  options: ["(5,6)", "(5,1)", "(10,7)", "(0,5)"],
  answer: 0,
  explanation: {
    en: "b has shape (5, 1): its single column is **broadcast** across the 6 columns of a, so c has shape **(5, 6)**. Addition never changes the size to (10, 7).",
    ar: "شكل b هو (5, 1)، فيُمدّد عموده الوحيد عبر أعمدة a الستة (**broadcasting**)، فيكون شكل c هو **(5, 6)**."
  },
  note: "The import line and the comment were added so the snippet runs; the original shows only the three lines." },
{ id: "lab-003", src: "KAUST Stage 2 2024 old theory exam Q59", topic: "python", isCompilation: true,
  text: "The output of the below code",
  code: "a = [1, 2, 3, 4]\nb = a.copy()\na.append(5)\nprint(\"a =\", a)\nprint(\"b =\", b)",
  options: ["error", "`a = [1, 2, 3, 4, 5]` `b = [1, 2, 3, 4]`", "`a = [1, 2, 3, 4, 5]` `b = [1, 2, 3, 4, 5]`", "`a = [1, 2, 3, 4]` `b = [1, 2, 3, 4]`"],
  answer: 1,
  explanation: {
    en: "\\`a.copy()\\` makes a **new, independent list**. Appending 5 to \\`a\\` changes only \\`a\\`: a = [1, 2, 3, 4, 5], b = [1, 2, 3, 4]. (With \\`b = a\\` both names would show the 5.)",
    ar: "\\`a.copy()\\` تنشئ **قائمة جديدة مستقلة**، فإضافة 5 إلى \\`a\\` تغيّر \\`a\\` فقط: a = [1, 2, 3, 4, 5] وb = [1, 2, 3, 4]. (لو كتبنا \\`b = a\\` لظهرت 5 في الاثنتين.)"
  } },
{ id: "lab-004", src: "KAUST Stage 2 2024 old theory exam Q11", topic: "tensors", isCompilation: true,
  text: "What is the result of the following:",
  code: "X = torch.tensor([[1, 0], [0, 1]])\nY = torch.tensor([[2, 1], [1, 2]])\nX_times_Y = X * Y",
  options: ["`tensor([[2, 0], [0, 2]])`", "`tensor([[0, 1], [1, 4]])`", "`tensor([2, 0], [0, 2])`", "`tensor([0, 1], [1, 4])`"],
  answer: 0,
  explanation: {
    en: "In PyTorch \\`*\\` is **element-wise**: $1\\cdot2 = 2$, $0\\cdot1 = 0$, $0\\cdot1 = 0$, $1\\cdot2 = 2$ → \\`tensor([[2, 0], [0, 2]])\\`. Option C has the same numbers but is not valid tensor syntax.",
    ar: "في PyTorch العملية \\`*\\` تضرب **عنصرًا بعنصر**: ‏2 و0 و0 و2 ← \\`tensor([[2, 0], [0, 2]])\\`. والخيار C نفس الأرقام لكن بكتابة غير صحيحة."
  } },
{ id: "lab-005", src: "KAUST Stage 2 2024 old theory exam Q58", topic: "tensors", isCompilation: true,
  text: "What is the result of the following:",
  code: "a = torch.tensor([[1, 2], [0, 1]])\nb = torch.tensor([[0, 1], [1, 0]])\na_times_b = a @ b\na_times_b",
  options: ["`tensor([[0, 1], [1, 0]])`", "`tensor([[2, 1], [1, 0]])`", "`tensor([[1, 1], [0, 0]])`", "`tensor([[0, 2], [1, 1]])`"],
  answer: 1,
  explanation: {
    en: "\\`@\\` is **matrix multiplication**. Row 1: $[1\\cdot0 + 2\\cdot1,\\ 1\\cdot1 + 2\\cdot0] = [2, 1]$. Row 2: $[0\\cdot0 + 1\\cdot1,\\ 0\\cdot1 + 1\\cdot0] = [1, 0]$.",
    ar: "\\`@\\` هو **ضرب المصفوفات**. الصف 1: $[0 + 2,\\ 1 + 0] = [2, 1]$. الصف 2: $[0 + 1,\\ 0 + 0] = [1, 0]$."
  },
  note: "The original form lists tensor([[2, 1], [1, 0]]) twice; the answer choices of the solved file are used here so that only one option is correct." },
{ id: "lab-006", src: "KAUST Stage 2 2024 old theory exam Q42", topic: "tensors", isCompilation: true,
  text: "What is the purpose of the following line of code?",
  code: "x.view(-1, 28*28)",
  options: ["We would like to view the first 28 elements of a tensor", "Convert to vector with 28* 28 elements", "We need to multiply every element by 28", "Convert images shape to 28 , 28"],
  answer: 1,
  explanation: {
    en: "\\`view\\` reshapes without changing the data. \\`(-1, 784)\\` flattens each 28×28 image into a **vector of 784 values**; \\`-1\\` lets PyTorch work out the batch size.",
    ar: "\\`view\\` تعيد تشكيل الـ tensor دون تغيير بياناته. ‏\\`(-1, 784)\\` تحوّل كل صورة 28×28 إلى **متجه من 784 قيمة**، و\\`-1\\` تجعل PyTorch يحسب حجم الدفعة تلقائيًا."
  } },
{ id: "lab-007", src: "KAUST Stage 2 2024 old theory exam Q48", topic: "tensors", isCompilation: true,
  text: "Consider the following code. How many rows and columns does the tensor yhat contain?",
  code: "X = torch.tensor([[1.0, 1.0, 1], [1.0, 2.0, 1], [1.0, 3.0, 1], [1.0, 3.0, 1]])\nmodel = nn.Linear(3, 1)\nyhat = model(X)",
  options: ["4,1", "3,1", "4,2", "4,4"],
  answer: 0,
  explanation: {
    en: "X has **4 rows** (samples) and 3 columns (features). \\`nn.Linear(3, 1)\\` maps 3 features to **1 output** per sample, so yhat is **4 × 1**.",
    ar: "X فيها **4 صفوف** (عينات) و3 أعمدة (ميزات). ‏\\`nn.Linear(3, 1)\\` يحوّل 3 ميزات إلى **مخرج واحد** لكل عينة، فيكون yhat بحجم **4 × 1**."
  },
  flag: "Answer-key conflict: the solved source changed option D to \"4,3\" and keyed \"4 rows, 3 columns\", which is wrong — nn.Linear(3, 1) outputs one column. The original exam's options are used here." },
{ id: "lab-009", src: "KAUST Stage 2 2024 old theory exam Q27", topic: "training-code", isCompilation: true,
  text: "What task does the following lines of code perform?",
  code: "q = torch.tensor(1.0, requires_grad=True)\nfq = 2*q**3 + q\nfq.backward()\nq.grad",
  options: ["Makes a function that we can use in any part of the code", "Determines the derivative of 2q**3+q and stores it in q.grad", "Differentiates the function with respect to all values", "Performs a forward pass through a neural network"],
  answer: 1,
  explanation: {
    en: "\\`requires_grad=True\\` tells autograd to track \\`q\\`; \\`fq.backward()\\` computes $\\dfrac{d}{dq}(2q^3 + q) = 6q^2 + 1$ and **stores it in \\`q.grad\\`** — here $6(1)^2 + 1 = 7$.",
    ar: "\\`requires_grad=True\\` تجعل autograd يتتبع \\`q\\`، و\\`fq.backward()\\` تحسب المشتقة $6q^2 + 1$ و**تخزنها في \\`q.grad\\`** — وهنا تساوي $7$."
  },
  note: "The original shows fq=2q**3+q (missing *); it is written 2*q**3 + q here so the code is valid Python." },
{ id: "lab-008", src: "KAUST Stage 2 2024 old theory exam Q31", topic: "training-code", isCompilation: true,
  text: "What does the following line of code do?",
  code: "optimizer.step()",
  options: ["Makes a prediction", "Clears the gradient", "Makes an update to its parameters", "Computes the gradient of the loss with respect to all the learnable parameters"],
  answer: 2,
  explanation: {
    en: "\\`optimizer.step()\\` **updates the parameters** using the gradients already stored in \\`.grad\\`. Computing those gradients is \\`loss.backward()\\`, and clearing them is \\`optimizer.zero_grad()\\`.",
    ar: "\\`optimizer.step()\\` **تحدّث المعاملات** باستخدام التدرجات المخزنة في \\`.grad\\`. أما حسابها فهو \\`loss.backward()\\`، ومسحها \\`optimizer.zero_grad()\\`."
  } },
{ id: "lab-010", src: "KAUST Stage 2 2024 old theory exam Q44", topic: "training-code", isCompilation: true,
  text: "How do you calculate the gradient and perform the update for Multiple Linear Regression with 10 input variables?",
  options: ["`loss.backward(d=10)` `optimizer.step(d=10)`", "`loss.backward()` `optimizer.step(d=10)`", "`loss.backward()` `optimizer.step()`", "`loss.backward(d=10)` `optimizer.step()`"],
  answer: 2,
  explanation: {
    en: "The calls are the same no matter how many inputs there are: \\`loss.backward()\\` computes the gradients of **all** parameters, then \\`optimizer.step()\\` updates all of them. There is no \\`d=10\\` argument.",
    ar: "الأوامر نفسها مهما كان عدد المدخلات: \\`loss.backward()\\` تحسب تدرجات **كل** المعاملات، ثم \\`optimizer.step()\\` تحدّثها كلها، ولا يوجد وسيط \\`d=10\\`."
  } },
{ id: "lab-011", src: "KAUST Stage 2 2024 old theory exam Q32", topic: "training-code", isCompilation: true,
  text: "What's wrong with the following code of training model?",
  code: "for epoch in range(num_epochs):\n    outputs = model(X)\n    loss = criterion(outputs, y)\n    total_loss.append(loss.item())\n    loss.backward()\n    optimizer.step()",
  options: ["The model object has not been created.", "Tensors should be optimized does not exist", "There is no loss function", "You have to clear the gradient"],
  answer: 3,
  explanation: {
    en: "PyTorch **adds** new gradients to the old ones in \\`.grad\\`. Without \\`optimizer.zero_grad()\\` at the start of each iteration, gradients pile up and the updates are wrong.",
    ar: "PyTorch **يجمع** التدرجات الجديدة فوق القديمة في \\`.grad\\`. بدون \\`optimizer.zero_grad()\\` في بداية كل تكرار تتراكم التدرجات وتصبح التحديثات خاطئة."
  } }
  ]
};
