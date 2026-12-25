/*
 * Stage 2 · Practical exam (الاختبار العملي)
 * ------------------------------------------------------------
 * Not multiple choice: each question is a task with steps. For every step:
 *   title, task (exam wording), code (the model solution), output, image, en / ar (explanations), note, bonus
 * Code and outputs come from the 2024 lab-exam solution notebooks (authors named in each question).
 * "toolkit" holds code from the academy labs, ordered by exam step.
 * Step ids must not change: the "practised" ticks are saved by  <question id>:<step id>.
 */
window.PRACTICAL_BANK = window.PRACTICAL_BANK || {};
window.PRACTICAL_BANK["practical-exam"] = {
 "title": "Practical Exam",
 "format": {
  "theory": {
   "title": "Theory exam",
   "ar": "الاختبار النظري",
   "facts": [
    "100 multiple-choice questions",
    "2 hours",
    "Paper-based — bring your own pencils",
    "No electronic devices"
   ],
   "factsAr": [
    "100 سؤال اختيار من متعدد",
    "ساعتان",
    "ورقي — أحضر أقلام الرصاص",
    "ممنوع أي جهاز إلكتروني"
   ]
  },
  "practical": {
   "title": "Practical exam (AI program)",
   "ar": "الاختبار العملي",
   "facts": [
    "3 questions · 3 hours",
    "Each question has sub-tasks, plus an optional bonus",
    "Usually covers Machine Learning, Deep Learning and one more task",
    "Bring your own laptop · no talking",
    "Internet allowed (Stack Overflow, official docs, the academy labs) — understand and adapt, do not copy solutions word for word",
    "Using any LLM (ChatGPT, Claude, Qwen, browser GPT extensions…) = removed from the exam on the spot"
   ],
   "factsAr": [
    "3 أسئلة · 3 ساعات",
    "كل سؤال فيه مهام فرعية، وبونس اختياري",
    "عادة يغطي تعلم الآلة والتعلم العميق ونوعًا ثالثًا",
    "أحضر لابتوبك · ممنوع الكلام",
    "الإنترنت مسموح (Stack Overflow، التوثيق الرسمي، لابات الأكاديمية) — افهم وعدّل، ولا تنسخ الحلول حرفيًا",
    "استخدام أي نموذج لغوي (ChatGPT، Claude، Qwen، إضافات GPT في المتصفح…) = طرد من الاختبار فورًا"
   ]
  },
  "note": "From the students’ notes in the course channel. Check the official announcement for your exam day."
 },
 "source": "KAUST Stage 2 lab exam 2024 — exam notebooks and model solutions",
 "questions": [
  {
   "id": "q1",
   "short": "Q1 ML classification",
   "kind": "ML",
   "kindAr": "تعلم الآلة",
   "title": "Q1 · Machine Learning — Classification",
   "ar": "السؤال 1 · تعلم الآلة — تصنيف",
   "subtitle": "Predict the outcome of a football match (home win / draw / away win)",
   "author": "Mohamed Eltayeb",
   "task": "## Task: Predict the outcome of a football match, based on historical match and player data.\n\nYou are provided with football matches dataset. This dataset includes historical match outcomes, player statistics, and other relevant factors. Your objective is to develop a multiclass classification model that accurately predicts the result of a football match: \"home win\", \"away win\", or \"draw\".\n\nYour target is the column: \"Score\".\n\nYou are provided with the code to download and load the csv file.\n\nYour work will be evaluated based on the completion of the following tasks:\n\nTasks:\n> *  EDA & Preprocessing: You should check the following points and ADD COMMENTS about your findings:\n>   \n>    1- Imbalance.\n>    \n>    2- Missing values.\n>    \n>    3- Duplicates.\n>    \n>    4- Categorical values.\n> * Baseline: Create a majority class baseline.\n> * Build a ML model: Train and evaluate using K-Fold (K=5) without shuffling, and with F1 Score as the metric.\n> * Plot the features importance of your model.\n> * Performance: Achieve F1 Score ≥ 0.5\n> * (Bonus): Use \"VotingClassifier\" from sklearn with parameter voting=\"soft\" to combine more than one model together then print the score (Documentation: https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.VotingClassifier.html)\n\nNote: You are allowed to use any models or libraries you want.",
   "dataset": {
    "id": "alihabibullah/question-1-dataset-for-exam",
    "file": "data.csv",
    "info": "Football matches. Target column: Score (Home Win / Draw / Away win). Text columns: Home Team, Away Team. The plot in the solution shows 412 matches (164 / 135 / 113)."
   },
   "steps": [
    {
     "id": "load",
     "title": "Load the data",
     "task": "You are provided with the code to download and load the csv file.",
     "code": "import kagglehub\nimport os\nimport pandas as pd\n# Download latest version\npath = kagglehub.dataset_download(\"alihabibullah/question-1-dataset-for-exam\")\n\nprint(\"Path to dataset files:\", path)\n\ncsv_path = os.path.join(path, \"data.csv\")\n\ndata = pd.read_csv(csv_path)\ndata.head()",
     "note": "The solution calls the table `train_df` (it read the file from a Kaggle path). If you load it with this code, add `train_df = data`.",
     "en": "This code is given in the exam notebook: `kagglehub` downloads the dataset and `pd.read_csv` loads `data.csv`.",
     "ar": "هذا الكود يكون موجودًا في دفتر الاختبار: `kagglehub` يحمّل البيانات و`pd.read_csv` يقرأ الملف `data.csv`."
    },
    {
     "id": "imbalance",
     "group": "EDA & Preprocessing",
     "title": "Imbalance",
     "task": "Check the target for imbalance and **add a comment** about your finding.",
     "code": "# 1. Is the target imbalanced?\ndef check_target_imbalance(df, target_column):\n    print(\"Target Distribution:\")\n    print(df[target_column].value_counts(normalize=True))\n    sns.countplot(x=df[target_column])\n    plt.title(\"Target Distribution\")\n    plt.show()\n\ncheck_target_imbalance(train_df, \"Score\")",
     "output": "Target Distribution:\nScore\nHome Win    0.398058\nDraw        0.327670\nAway win    0.274272\nName: proportion, dtype: float64",
     "image": "data/stage-2/img/practical/q1-target-distribution.png",
     "imageAlt": "Bar chart of the Score classes: Home Win, Draw, Away win",
     "comment": "Data is relatively balanced.",
     "en": "`value_counts(normalize=True)` gives each class as a share: Home Win 40%, Draw 33%, Away win 27%. No class is tiny, so the data is **relatively balanced** and no resampling is needed. Write that comment — the comment is part of the grade.",
     "ar": "`value_counts(normalize=True)` يعطي نسبة كل فئة: فوز المضيف 40%، تعادل 33%، فوز الضيف 27%. لا توجد فئة صغيرة جدًا، فالبيانات **متوازنة نسبيًا** ولا نحتاج إعادة موازنة. اكتب هذا التعليق لأنه جزء من الدرجة."
    },
    {
     "id": "missing",
     "group": "EDA & Preprocessing",
     "title": "Missing values",
     "task": "Check for missing values and **add a comment**.",
     "code": "# 2. Do we have missing values?\ndef check_missing_values(df):\n    missing_values = df.isnull().sum()\n    print(\"Missing Values per Column:\")\n    print(missing_values[missing_values > 0])\n    if missing_values.any():\n        print(\"\\nHandle Missing Values as needed.\")\n    else:\n        print(\"\\nNo Missing Values Found.\")\n\ncheck_missing_values(train_df)",
     "output": "Missing Values per Column:\nSeries([], dtype: int64)\n\nNo Missing Values Found.",
     "en": "`df.isnull().sum()` counts the missing cells in each column. Here every count is 0 → comment: *no missing values, nothing to fill*.",
     "ar": "`df.isnull().sum()` يعدّ الخلايا الفارغة في كل عمود. هنا كلها 0، فالتعليق: *لا توجد قيم مفقودة ولا نحتاج تعبئة*."
    },
    {
     "id": "duplicates",
     "group": "EDA & Preprocessing",
     "title": "Duplicates",
     "task": "Check for duplicate samples and **add a comment**.",
     "code": "# 4. Do we have duplicate samples?\ndef check_duplicates(df):\n    duplicates = df.duplicated().sum()\n    print(f\"Number of Duplicate Samples: {duplicates}\")\n    if duplicates > 0:\n        print(\"Dropping Duplicates...\")\n        df.drop_duplicates(inplace=True)\n        print(\"Duplicates Dropped.\")\n    else:\n        print(\"No Duplicate Samples Found.\")\n\ncheck_duplicates(train_df)",
     "output": "Number of Duplicate Samples: 0\nNo Duplicate Samples Found.",
     "en": "`df.duplicated().sum()` counts rows that repeat an earlier row. 0 duplicates → comment: *no duplicates*. If there were some, `drop_duplicates()` removes them.",
     "ar": "`df.duplicated().sum()` يعدّ الصفوف المكررة. النتيجة 0، فالتعليق: *لا توجد صفوف مكررة*. ولو وُجدت نحذفها بـ `drop_duplicates()`."
    },
    {
     "id": "categorical",
     "group": "EDA & Preprocessing",
     "title": "Categorical values",
     "task": "Find the categorical columns, **comment**, and encode them.",
     "code": "# 3. Do we have categorical columns?\ndef encode_categorical_columns(df):\n    categorical_cols = df.select_dtypes(include=[\"object\"]).columns\n    print(\"Categorical Columns:\", list(categorical_cols))\n\nlabel_encoders = encode_categorical_columns(train_df)\n\nfrom sklearn.preprocessing import LabelEncoder\n\ncategorical_cols = train_df.select_dtypes(include=[\"object\"]).columns\nfor col in categorical_cols:\n    print(f\"Encoding column: {col}\")\n    le = LabelEncoder()\n    train_df[col] = le.fit_transform(train_df[col])\ntrain_df",
     "output": "Categorical Columns: ['Home Team', 'Away Team', 'Score']\nEncoding column: Home Team\nEncoding column: Away Team\nEncoding column: Score",
     "en": "`select_dtypes(include=[\"object\"])` finds the text columns: Home Team, Away Team and the target Score. Models need numbers, so `LabelEncoder` turns each category into an integer (0, 1, 2 …).",
     "ar": "`select_dtypes(include=[\"object\"])` يجد الأعمدة النصية: Home Team وAway Team والهدف Score. النماذج تحتاج أرقامًا، فـ `LabelEncoder` يحول كل فئة إلى رقم صحيح (0، 1، 2 …)."
    },
    {
     "id": "baseline",
     "group": "Baseline",
     "title": "Majority-class baseline",
     "task": "Create a majority class baseline.",
     "code": "# Modeling\nX = train_df.drop(\"Score\",axis=1)\ny = train_df['Score']\n\n# Calculate the majority class baseline\nmajority_class = y.value_counts().idxmax()\nbaseline_pred = [majority_class] * len(y)\n\n# Evaluate the baseline\nbaseline_f1 = f1_score(y, baseline_pred, average='weighted')\nprint(f\"Baseline F1-Score (majority class): {baseline_f1:.4f}\")",
     "output": "Baseline F1-Score (majority class): 0.2267",
     "en": "The baseline always predicts the most common class (Home Win). Its weighted F1 is **0.2267**; any real model must beat this number.",
     "ar": "خط الأساس يتنبأ دائمًا بالفئة الأكثر (فوز المضيف). قيمة F1 الموزونة له **0.2267**، وأي نموذج حقيقي يجب أن يتفوق عليها."
    },
    {
     "id": "kfold",
     "group": "Build a ML model",
     "title": "Train & evaluate with K-Fold (K=5, no shuffling, F1)",
     "task": "Train and evaluate using K-Fold (K=5) without shuffling, and with F1 Score as the metric.",
     "code": "# Define classification models\nmodels = {\n    \"Logistic Regression\": LogisticRegression(max_iter=10000),\n    \"Random Forest Classifier\": RandomForestClassifier(n_estimators=100),\n    \"CatBoost Classifier\": CatBoostClassifier(verbose=0)\n}\n\nmodels[\"Ensemble\"] = VotingClassifier(estimators=[\n        ('lr', models[\"CatBoost Classifier\"]), ('rf', models[\"Logistic Regression\"]), ('gnb', models[\"Random Forest Classifier\"])], voting=\"soft\")\n\nfor model_name, model in models.items():\n    scores_accuracy = []\n    scores_precision = []\n    scores_recall = []\n    scores_f1 = []\n\n    # Stratified 5-Fold Cross-Validation\n    skf = KFold(n_splits=5)\n    for train_index, test_index in skf.split(X, y):\n        # Split data into training and testing sets\n        X_Train, X_Test = X.loc[train_index, :], X.loc[test_index, :]\n        y_Train, y_Test = y.iloc[train_index], y.iloc[test_index]\n        # Train the model\n        model.fit(X_Train, y_Train)\n        # Predict on the test set\n        y_pred = model.predict(X_Test)\n\n        # Calculate metrics\n        scores_f1.append(f1_score(y_Test, y_pred, average='weighted'))\n\n    # Print the results\n    print(f\"{model_name} F1-Score: {np.mean(scores_f1):.4f}\")\n    print(\"\\n\")",
     "output": "Logistic Regression F1-Score: 0.5146\n\nRandom Forest Classifier F1-Score: 0.4828\n\nCatBoost Classifier F1-Score: 0.5088\n\nEnsemble F1-Score: 0.5027",
     "note": "The comment in the code says “Stratified”, but the code uses `KFold(n_splits=5)` — which is what the task asks for (no shuffling is the default). In the ensemble the short names are mixed up (`\"lr\"` is CatBoost); the result is not affected.",
     "en": "`KFold(n_splits=5)` splits the rows into 5 folds **in order** (shuffle is off by default). Each fold is the test set once; the score is the mean F1 over the 5 folds. For 3 classes `f1_score` needs an `average` — the solution uses `\"weighted\"`. Results: Logistic Regression **0.5146**, CatBoost 0.5088, Random Forest 0.4828.",
     "ar": "`KFold(n_splits=5)` يقسم الصفوف إلى 5 أجزاء **بالترتيب** (الخلط مطفأ افتراضيًا). كل جزء يكون مجموعة اختبار مرة واحدة، والنتيجة متوسط F1 للأجزاء الخمسة. مع 3 فئات يحتاج `f1_score` قيمة `average` والحل يستخدم `\"weighted\"`. النتائج: Logistic Regression **0.5146** وCatBoost 0.5088 وRandom Forest 0.4828."
    },
    {
     "id": "importance",
     "title": "Plot the feature importance",
     "task": "Plot the features importance of your model.",
     "code": "# Retrieve CatBoost feature importances and sort them\ncatboost_model = models[\"CatBoost Classifier\"]\ncatboost_importance = list(zip(X.columns, catboost_model.feature_importances_))\nsorted_catboost_importance = sorted(catboost_importance, key=lambda x: x[1], reverse=True)\n\n# Extract features and their importances\nfeatures, importances = zip(*sorted_catboost_importance)\n\n# Plot feature importances\nplt.figure(figsize=(18, 14))\nplt.barh(features, importances, color='orange')\nplt.xlabel('Importance Score')\nplt.ylabel('Features')\nplt.title('CatBoost Feature Importance')\nplt.gca().invert_yaxis()  # Invert y-axis to show the most important features at the top\nplt.show()",
     "image": "data/stage-2/img/practical/q1-catboost-importance.png",
     "imageAlt": "Horizontal bar chart of CatBoost feature importances",
     "en": "Tree models such as CatBoost, LightGBM and Random Forest have `feature_importances_`. Pair them with the column names, sort, and draw a horizontal bar chart. (The model here is the one fitted on the last fold.)",
     "ar": "نماذج الأشجار مثل CatBoost وLightGBM وRandom Forest لديها `feature_importances_`. نربطها بأسماء الأعمدة ونرتبها ثم نرسمها أعمدة أفقية. (النموذج هنا هو المدرَّب على آخر جزء.)"
    },
    {
     "id": "performance",
     "title": "Performance: F1 ≥ 0.5",
     "task": "Achieve F1 Score ≥ 0.5",
     "en": "Met: Logistic Regression reaches **0.5146** and CatBoost 0.5088 (baseline 0.2267). Print the mean F1 clearly so the grader can see it.",
     "ar": "تحقق الشرط: Logistic Regression وصل **0.5146** وCatBoost 0.5088 (خط الأساس 0.2267). اطبع متوسط F1 بوضوح ليراه المصحح."
    },
    {
     "id": "bonus",
     "bonus": true,
     "title": "VotingClassifier (soft)",
     "task": "Use \"VotingClassifier\" from sklearn with voting=\"soft\" to combine more than one model together then print the score.",
     "code": "models[\"Ensemble\"] = VotingClassifier(estimators=[\n        ('lr', models[\"CatBoost Classifier\"]), ('rf', models[\"Logistic Regression\"]), ('gnb', models[\"Random Forest Classifier\"])], voting=\"soft\")",
     "output": "Ensemble F1-Score: 0.5027",
     "en": "Soft voting averages the predicted **probabilities** of the models and picks the class with the highest average (hard voting counts votes). It is added to the same `models` dict, so the K-Fold loop scores it too: **0.5027**.",
     "ar": "التصويت الناعم يأخذ متوسط **الاحتمالات** المتوقعة من النماذج ويختار الفئة ذات المتوسط الأعلى (أما الصلب فيعدّ الأصوات). أُضيف إلى نفس القاموس `models` فتقيّمه حلقة K-Fold أيضًا: **0.5027**."
    }
   ],
   "libraries": [
    "numpy",
    "pandas",
    "matplotlib",
    "seaborn",
    "scipy",
    "tqdm",
    "optuna",
    "sklearn",
    "lightgbm",
    "xgboost",
    "catboost",
    "kagglehub"
   ],
   "mistakes": [
    {
     "step": "load",
     "title": "Load the data",
     "text": "The solution calls the table `train_df` (it read the file from a Kaggle path). If you load it with this code, add `train_df = data`."
    },
    {
     "step": "kfold",
     "title": "Train & evaluate with K-Fold (K=5, no shuffling, F1)",
     "text": "The comment in the code says “Stratified”, but the code uses `KFold(n_splits=5)` — which is what the task asks for (no shuffling is the default). In the ensemble the short names are mixed up (`\"lr\"` is CatBoost); the result is not affected."
    }
   ]
  },
  {
   "id": "q2",
   "short": "Q2 Deep learning",
   "kind": "DL",
   "kindAr": "التعلم العميق",
   "title": "Q2 · Deep Learning — Neural network (PyTorch)",
   "ar": "السؤال 2 · التعلم العميق — شبكة عصبية (PyTorch)",
   "subtitle": "Human activity recognition from WiFi signals",
   "author": "Ahmed Y. Radwan",
   "task": "# Human Activity Recognition Using WiFi Signals\n\n## Overview\nHuman Activity Recognition (HAR) using WiFi signals leverages the unique properties of wireless channel variations to detect different activities.\n\n## Data Format\n- **WiFi signal data** is similar to image data in structure, represented in the shape `(channels, height, width)`, but with a different interpretation:\n  - `channels` → **channel**\n  - `height` → **Time Steps**\n  - `width` → **Antenna Pairs (transmitter-receiver combinations)**\n- **Labels** represent a predefined set of classes, as is typical in classification tasks.",
   "dataset": {
    "id": "alihabibullah/question-2-data",
    "file": "WiFiSensingDataset.pt",
    "info": "A dictionary of PyTorch tensors: X_train, y_train, X_test, y_test. X_train shape (2500, 1, 250, 90) = (samples, channel, time steps, antenna pairs); 7 activity classes; values between 0 and 1."
   },
   "steps": [
    {
     "id": "load",
     "title": "Read the data",
     "task": "The data is a PyTorch `.pt` file.",
     "code": "import kagglehub\npath = kagglehub.dataset_download(\"alihabibullah/question-2-data\")\n\nprint(\"Path to dataset files:\", path)\n\nimport os\nos.listdir(path)\n\nimport torch\n\n# Load the .pt file\ndata = torch.load(f\"{path}/WiFiSensingDataset.pt\")",
     "output": "['WiFiSensingDataset.pt']",
     "note": "`torch.load` prints a FutureWarning about `weights_only` — it is only a warning. `data` is a dictionary with `X_train`, `y_train`, `X_test`, `y_test`.",
     "en": "`torch.load` reads the saved dictionary of tensors. The inputs have the image-like shape (samples, channels, time steps, antenna pairs).",
     "ar": "`torch.load` يقرأ القاموس المحفوظ من الموترات. المدخلات بشكل يشبه الصور: (العينات، القنوات، الخطوات الزمنية، أزواج الهوائيات)."
    },
    {
     "id": "analyze",
     "group": "Task 1: Analyze the dataset",
     "title": "Labels, shape, maximum, minimum",
     "task": "1. Determine the number of unique labels in the dataset.\n2. Determine the shape of the input data (number of samples and features).\n3. Find the maximum value in the dataset.\n4. Find the minimum value in the dataset.",
     "code": "# 1. Determine the number of unique labels in y_train\nnumber_of_labels = len(torch.unique(data['y_train']))\nprint(f\"Number of unique labels: {number_of_labels}\")\n\n# 2. Determine the shape of the input data (X_train)\ndata_shape = data['X_train'].shape\nprint(f\"Shape of the input data (X_train): {data_shape} (n_samples, channels, time_steps, subcarriers)\")\n\n# 3. Find the maximum value in the dataset (X_train)\nmaximum_value = torch.max(data['X_train'])\nprint(f\"Maximum value in X_train: {maximum_value}\")\n\n# 4. Find the minimum value in the dataset (X_train)\nminimum_value = torch.min(data['X_train'])\nprint(f\"Minimum value in X_train: {minimum_value}\")",
     "output": "Number of unique labels: 7\nShape of the input data (X_train): torch.Size([2500, 1, 250, 90]) (n_samples, channels, time_steps, subcarriers)\nMaximum value in X_train: 1.0\nMinimum value in X_train: 0.0",
     "en": "`torch.unique` → **7** classes. `.shape` → **(2500, 1, 250, 90)**: 2500 samples, each 1 × 250 × 90 = 22,500 features. `torch.max` / `torch.min` → **1.0** and **0.0**, so the data is already scaled to [0, 1].",
     "ar": "`torch.unique` ← **7** فئات. `.shape` ← **(2500, 1, 250, 90)**: 2500 عينة، كل عينة 1 × 250 × 90 = 22,500 ميزة. `torch.max` و`torch.min` ← **1.0** و**0.0**، فالبيانات مقيسة مسبقًا بين 0 و1."
    },
    {
     "id": "design",
     "group": "Task 2: Build and evaluate a neural network",
     "title": "Design a network (maximum 5 layers)",
     "task": "Build a compact neural network with no more than 5 layers. Clearly specify the type of each layer (e.g., Dense, Conv2D) and any activation functions used.",
     "code": "import torch.nn as nn\nimport torch.optim as optim\nfrom torch.utils.data import DataLoader, TensorDataset\n\n# Create a simple neural network (maximum 5 layers)\nclass SimpleNN(nn.Module):\n    def __init__(self, input_size, num_classes):\n        super(SimpleNN, self).__init__()\n        self.model = nn.Sequential(\n            nn.Flatten(),\n            nn.Linear(input_size, 128),\n            nn.ReLU(),\n            nn.Linear(128, 64),\n            nn.ReLU(),\n            nn.Linear(64, num_classes)\n        )\n\n    def forward(self, x):\n        return self.model(x)",
     "en": "Layers: `Flatten` (22,500 inputs) → `Linear(22500, 128)` + ReLU → `Linear(128, 64)` + ReLU → `Linear(64, 7)`. That is **3 Dense (Linear) layers**, well under 5. The last layer has no softmax: `CrossEntropyLoss` applies it internally, exactly as in the Day 4 lab.",
     "ar": "الطبقات: `Flatten` (22,500 مدخل) ← `Linear(22500, 128)` + ReLU ← `Linear(128, 64)` + ReLU ← `Linear(64, 7)`. أي **3 طبقات Dense (Linear)** وهذا أقل من 5. الطبقة الأخيرة بدون softmax لأن `CrossEntropyLoss` يطبقها داخليًا، تمامًا كما في لاب اليوم 4."
    },
    {
     "id": "train",
     "group": "Task 2: Build and evaluate a neural network",
     "title": "Train and evaluate — and discuss",
     "task": "Train your network on the provided dataset and report the evaluation metrics (e.g., accuracy, loss). Discuss the performance of your model and any challenges faced during training.",
     "code": "# Prepare the dataset\nX_train = data['X_train'].reshape(data['X_train'].shape[0], -1)  # Flatten for fully connected layers\ny_train = data['y_train'].long()\nX_test = data['X_test'].reshape(data['X_test'].shape[0], -1)\ny_test = data['y_test'].long()\n\ntrain_dataset = TensorDataset(X_train, y_train)\ntrain_loader = DataLoader(train_dataset, batch_size=32, shuffle=True)\n\n# Initialize the model\ninput_size = X_train.shape[1]\nnum_classes = number_of_labels\nmodel = SimpleNN(input_size, num_classes)\n\n# Define loss function and optimizer\ncriterion = nn.CrossEntropyLoss()\noptimizer = optim.Adam(model.parameters(), lr=0.001)\n\n# Train the model\nepochs = 10\nfor epoch in range(epochs):\n    for inputs, labels in train_loader:\n        optimizer.zero_grad()\n        outputs = model(inputs)\n        loss = criterion(outputs, labels)\n        loss.backward()\n        optimizer.step()\n    print(f\"Epoch {epoch+1}/{epochs}, Loss: {loss.item():.4f}\")\n\n# Evaluate the model\nwith torch.no_grad():\n    test_outputs = model(X_test)\n    predictions = torch.argmax(test_outputs, axis=1)\n    accuracy = (predictions == y_test).sum().item() / y_test.size(0)\n\nprint(f\"Test Accuracy: {accuracy * 100:.2f}%\")",
     "output": "Epoch 1/10, Loss: 2.5785\nEpoch 2/10, Loss: 0.8548\nEpoch 3/10, Loss: 0.8127\nEpoch 4/10, Loss: 0.9009\nEpoch 5/10, Loss: 1.4779\nEpoch 6/10, Loss: 1.3959\nEpoch 7/10, Loss: 1.8243\nEpoch 8/10, Loss: 0.6906\nEpoch 9/10, Loss: 3.1787\nEpoch 10/10, Loss: 0.4917\nTest Accuracy: 42.60%",
     "note": "Test accuracy is only **42.60%**. The loss printed each epoch is the loss of the **last batch**, so it jumps around (0.49 – 3.18). The Day 4 lab’s `train_one_epoch` / `validate` functions (in the Code toolkit) print the average loss per epoch and accuracy each epoch — they can be reused here.",
     "en": "Report test accuracy (**42.60%**) and the loss. For the **discussion**, mention for example: 7 classes, so chance is about 14% — the model learned something, but not much; flattening throws away the time × antenna structure; the first layer has about 2.9 million weights for only 2,500 samples (risk of overfitting); the loss is noisy. Ideas: average the loss per epoch, add a validation split, try more epochs or a lower learning rate, or use `Conv2d` layers (still ≤ 5 layers).",
     "ar": "اذكر دقة الاختبار (**42.60%**) والخسارة. وفي **المناقشة** اذكر مثلًا: 7 فئات فالتخمين العشوائي حوالي 14%، فالنموذج تعلّم شيئًا لكن ليس كثيرًا؛ التسطيح يضيّع بنية الزمن × الهوائيات؛ الطبقة الأولى فيها حوالي 2.9 مليون وزن مقابل 2,500 عينة فقط (خطر فرط التعلم)؛ الخسارة متذبذبة. أفكار للتحسين: متوسط الخسارة لكل حقبة، مجموعة تحقق، حقب أكثر أو معدل تعلم أقل، أو طبقات `Conv2d` (مع البقاء ≤ 5 طبقات)."
    }
   ],
   "libraries": [
    "kagglehub",
    "torch"
   ],
   "mistakes": [
    {
     "step": "load",
     "title": "Read the data",
     "text": "`torch.load` prints a FutureWarning about `weights_only` — it is only a warning. `data` is a dictionary with `X_train`, `y_train`, `X_test`, `y_test`."
    },
    {
     "step": "train",
     "title": "Train and evaluate — and discuss",
     "text": "Test accuracy is only **42.60%**. The loss printed each epoch is the loss of the **last batch**, so it jumps around (0.49 – 3.18). The Day 4 lab’s `train_one_epoch` / `validate` functions (in the Code toolkit) print the average loss per epoch and accuracy each epoch — they can be reused here."
    }
   ]
  },
  {
   "id": "q3",
   "short": "Q3 ML regression",
   "kind": "ML",
   "kindAr": "تعلم الآلة",
   "title": "Q3 · Machine Learning — Regression (time series)",
   "ar": "السؤال 3 · تعلم الآلة — انحدار (سلسلة زمنية)",
   "subtitle": "Predict carbon emissions from Sentinel-5P satellite observations",
   "author": "Mohamed Eltayeb",
   "task": "## Task: Predict Carbon Emissions Based on Satellite Observations\n\n* You are provided with a time series satellite observations dataset extracted from Sentinel-5P satelite from 2019 to 2021.\n\n* Your objective is to build a regression model that accurately predicts the amount of carbon emissions in the next years.\n\n* Your target is the column: \"emission\".\n\n* You are provided with the code to download and load the csv file.\n\n* Your work will be evaluated based on the completion of the given tasks below.\n\n* You are allowed to use any models or libraries you want.\n    \n---",
   "dataset": {
    "id": "mohammad2012191/q3-data",
    "file": "train.csv",
    "info": "79,023 rows of Sentinel-5P satellite readings. Columns include ID_LAT_LON_YEAR_WEEK, latitude, longitude, year (2019–2021), week_no, many gas columns, and the target emission."
   },
   "steps": [
    {
     "id": "load",
     "title": "Load the data",
     "task": "You are provided with the code to download and load the csv file.",
     "code": "import pandas as pd\nimport gdown\nimport kagglehub\nimport os\n\npath = kagglehub.dataset_download(\"mohammad2012191/q3-data\")\n\nprint(\"Path to dataset files:\", path)\n\ncsv_path = os.path.join(path, \"train.csv\")\n\ndata = pd.read_csv(csv_path)\ndata.head()",
     "en": "This code is given in the exam notebook. The solution then works on the DataFrame `data`.",
     "ar": "هذا الكود موجود في دفتر الاختبار، والحل يعمل بعدها على الجدول `data`."
    },
    {
     "id": "drop-id",
     "group": "EDA & Preprocessing",
     "title": "Drop the ID feature",
     "task": "# 1. TODO",
     "code": "# Drop ID column\ndata = data.drop('ID_LAT_LON_YEAR_WEEK', axis=1)",
     "en": "`drop(..., axis=1)` removes a **column**. The ID only joins latitude, longitude, year and week into text, so it adds nothing new.",
     "ar": "`drop(..., axis=1)` يحذف **عمودًا**. المعرّف مجرد دمج نصي للإحداثيات والسنة والأسبوع فلا يضيف معلومة جديدة."
    },
    {
     "id": "missing",
     "group": "EDA & Preprocessing",
     "title": "Check missing values and handle them",
     "task": "# 2. TODO",
     "code": "# Check missing values\nmissing_values = data.isnull().sum()\nprint(\"Columns with missing values:\")\nprint(missing_values[missing_values > 0])\n\n# Fill missing values with mean for each column\ndata = data.fillna(data.mean())",
     "en": "Many satellite columns have gaps (up to 14,609 missing). The solution fills each column with its **mean** (`fillna(data.mean())`). Other valid choices: median, or dropping columns that are mostly empty.",
     "ar": "أعمدة كثيرة من القمر الصناعي فيها فراغات (حتى 14,609 قيمة مفقودة). الحل يعبّئ كل عمود **بمتوسطه** (`fillna(data.mean())`). خيارات صحيحة أخرى: الوسيط، أو حذف الأعمدة الفارغة غالبًا.",
     "output": "Columns with missing values:\nSulphurDioxide_SO2_column_number_density          14609\nSulphurDioxide_SO2_column_number_density_amf      14609\nSulphurDioxide_SO2_slant_column_number_density    14609\nSulphurDioxide_cloud_fraction                     14609\nSulphurDioxide_sensor_azimuth_angle               14609\n...\nCloud_surface_albedo                                484\nCloud_sensor_azimuth_angle                          484\nCloud_sensor_zenith_angle                           484\nCloud_solar_azimuth_angle                           484\nCloud_solar_zenith_angle                            484\nLength: 70, dtype: int64"
    },
    {
     "id": "hist",
     "group": "EDA & Preprocessing",
     "title": "Plot the “emission” histogram",
     "task": "# 3. TODO",
     "code": "plt.figure(figsize=(10, 6))\nplt.hist(data['emission'], bins=60, edgecolor='black')\nplt.title('Distribution of Emissions')\nplt.xlabel('Emission')\nplt.ylabel('Count')\nplt.show()",
     "en": "`plt.hist` with `bins` shows how the target is spread. Most locations have low emissions with a long tail of high values (right-skewed).",
     "ar": "`plt.hist` مع `bins` يبين توزيع الهدف. معظم المواقع انبعاثاتها منخفضة مع ذيل طويل من القيم العالية (التواء لليمين).",
     "image": "data/stage-2/img/practical/q3-emission-histogram.png",
     "imageAlt": "Histogram of emission values"
    },
    {
     "id": "map",
     "group": "EDA & Preprocessing",
     "title": "Scatter plot of latitude / longitude coloured by emission",
     "task": "# 4. TODO",
     "code": "plt.figure(figsize=(10, 6))\nplt.scatter(data['longitude'], data['latitude'], c=data['emission'])\nplt.colorbar(label='Emission')\nplt.title('Geographic Distribution of Emissions')\nplt.xlabel('Longitude')\nplt.ylabel('Latitude')\nplt.show()",
     "en": "`plt.scatter(x, y, c=column)` colours each point by a value; `plt.colorbar` adds the scale. Longitude goes on x, latitude on y — it draws a map of the locations.",
     "ar": "`plt.scatter(x, y, c=column)` يلوّن كل نقطة حسب قيمة، و`plt.colorbar` يضيف المقياس. خط الطول على x وخط العرض على y فيظهر كخريطة للمواقع.",
     "image": "data/stage-2/img/practical/q3-emission-map.png",
     "imageAlt": "Scatter map of locations coloured by emission"
    },
    {
     "id": "location",
     "group": "Feature engineering",
     "title": "Add a “Location” feature",
     "task": "# 1. TODO",
     "code": "# Create location feature\ndata['Location'] = data['latitude'].astype(str) + '_' + data['longitude'].astype(str)",
     "en": "`astype(str)` turns the numbers into text, and `+` joins the strings → one ID per place, e.g. `-0.51_29.29`.",
     "ar": "`astype(str)` يحول الأرقام إلى نص، و`+` يدمج النصوص ← معرّف واحد لكل مكان مثل `-0.51_29.29`."
    },
    {
     "id": "agg",
     "group": "Feature engineering",
     "title": "Average emission per location (groupby + merge)",
     "task": "# 2. TODO",
     "code": "# Calculate average emissions per location\nlocation_avg_emission = data.groupby('Location')['emission'].mean().reset_index()\nlocation_avg_emission.columns = ['Location', 'avg_location_emission']\n\n# Merge back to original data\ndata = data.merge(location_avg_emission, on='Location', how='left')",
     "en": "`groupby(\"Location\")[\"emission\"].mean()` gives one average per place; `merge(..., on=\"Location\", how=\"left\")` adds it back to every row of that place.",
     "ar": "`groupby(\"Location\")[\"emission\"].mean()` يعطي متوسطًا واحدًا لكل مكان، و`merge(..., on=\"Location\", how=\"left\")` يضيفه لكل صفوف ذلك المكان.",
     "note": "This average is computed on **all** years, including 2021 (the validation year), so information from the answers leaks into a feature and the validation MAE looks better than it really is. Safer: compute the average on the 2019–2020 rows only and merge it into both sets. Do what the task says, but you can mention this."
    },
    {
     "id": "encode",
     "group": "Feature engineering",
     "title": "Label-encode the categorical features",
     "task": "# 3. TODO",
     "code": "from sklearn.preprocessing import LabelEncoder\n\n# Encode Location feature\nle = LabelEncoder()\ndata['Location'] = le.fit_transform(data['Location'])",
     "en": "After dropping the ID, `Location` is the only text column, so it is the one encoded. To find text columns use `data.select_dtypes(include=\"object\").columns`.",
     "ar": "بعد حذف المعرّف يبقى `Location` العمود النصي الوحيد، فهو الذي يُرمَّز. ولإيجاد الأعمدة النصية استخدم `data.select_dtypes(include=\"object\").columns`."
    },
    {
     "id": "baseline",
     "group": "Modeling",
     "title": "Median baseline + MAE",
     "task": "# 1. TODO",
     "code": "from sklearn.metrics import mean_absolute_error\n\n# Calculate baseline predictions using median\nbaseline_pred = data['emission'].median()\nbaseline_mae = mean_absolute_error(data['emission'], [baseline_pred] * len(data))\nprint(f\"Baseline MAE: {baseline_mae:.4f}\")",
     "en": "Predict the median for every row and measure MAE: **67.10**. The model must beat this.",
     "ar": "نتنبأ بالوسيط لكل الصفوف ونحسب MAE: **67.10**. يجب أن يتفوق النموذج على هذا الرقم.",
     "output": "Baseline MAE: 67.1010"
    },
    {
     "id": "split",
     "group": "Modeling",
     "title": "Time-based train / validation split",
     "task": "# 2. TODO",
     "code": "# Split data\ntrain_data = data[data['year'].isin([2019, 2020])]\nvalid_data = data[data['year'] == 2021]\n\n# Prepare features and target\nfeatures = [col for col in data.columns if col != 'emission']\nX_train = train_data[features]\ny_train = train_data['emission']\nX_valid = valid_data[features]\ny_valid = valid_data['emission']",
     "en": "`isin([2019, 2020])` keeps those years for training and `== 2021` for validation. With time series you train on the **past** and test on the **future** — no random split.",
     "ar": "`isin([2019, 2020])` يأخذ هاتين السنتين للتدريب و`== 2021` للتحقق. مع السلاسل الزمنية ندرب على **الماضي** ونختبر على **المستقبل**، بدون تقسيم عشوائي."
    },
    {
     "id": "lgbm",
     "group": "Modeling",
     "title": "Train a LGBMRegressor",
     "task": "# 3. TODO",
     "code": "from lightgbm import LGBMRegressor\n\n# Initialize and train model\nmodel = LGBMRegressor(random_state=42, verbose=-1)\nmodel.fit(X_train, y_train)",
     "en": "`LGBMRegressor(...).fit(X_train, y_train)` — gradient-boosted trees, fast and strong on tabular data. `verbose=-1` hides LightGBM’s log lines.",
     "ar": "`LGBMRegressor(...).fit(X_train, y_train)` — أشجار معززة بالتدرج، سريعة وقوية على البيانات الجدولية. و`verbose=-1` يخفي رسائل LightGBM.",
     "output": "LGBMRegressor(random_state=42, verbose=-1)"
    },
    {
     "id": "mae",
     "group": "Modeling",
     "title": "Evaluate on validation with MAE",
     "task": "# 4. TODO",
     "code": "# Make predictions and calculate MAE\nvalid_pred = model.predict(X_valid)\nmodel_mae = mean_absolute_error(y_valid, valid_pred)\nprint(f\"Model MAE: {model_mae:.4f}\")",
     "en": "Validation MAE **11.57** vs the baseline 67.10 — much better (keep the leakage note in mind).",
     "ar": "MAE على التحقق **11.57** مقابل 67.10 لخط الأساس — تحسن كبير (مع الانتباه لملاحظة التسريب).",
     "output": "Model MAE: 11.5707"
    },
    {
     "id": "importance",
     "group": "Modeling",
     "title": "Plot the feature importance",
     "task": "# 5. TODO",
     "code": "# Plot feature importance\nimportance = pd.DataFrame({\n    'feature': features,\n    'importance': model.feature_importances_\n})\nimportance = importance.sort_values('importance', ascending=True).tail(10)\n\nplt.figure(figsize=(10, 6))\nplt.barh(importance['feature'], importance['importance'])\nplt.title('Top 10 Feature Importance')\nplt.xlabel('Importance')\nplt.tight_layout()\nplt.show()",
     "en": "Build a DataFrame of feature names + `model.feature_importances_`, sort, keep the top 10 and draw `plt.barh`.",
     "ar": "نبني جدولًا من أسماء الميزات و`model.feature_importances_` ثم نرتب ونأخذ أعلى 10 ونرسم `plt.barh`.",
     "image": "data/stage-2/img/practical/q3-lgbm-importance.png",
     "imageAlt": "Top 10 LightGBM feature importances"
    },
    {
     "id": "pred-hist",
     "group": "Modeling",
     "title": "Histogram of the validation predictions",
     "task": "# 6. TODO",
     "code": "plt.figure(figsize=(10, 6))\nplt.hist(valid_pred, bins=30, edgecolor='black')\nplt.title('Distribution of Predictions')\nplt.xlabel('Predicted Emission')\nplt.ylabel('Count')\nplt.show()",
     "en": "Same as the target histogram, but on `valid_pred`. Compare the two shapes: a good model predicts a similar spread.",
     "ar": "مثل مدرج الهدف لكن على `valid_pred`. قارن الشكلين: النموذج الجيد يعطي توزيعًا مشابهًا.",
     "image": "data/stage-2/img/practical/q3-prediction-histogram.png",
     "imageAlt": "Histogram of predicted emissions"
    }
   ],
   "libraries": [
    "pandas",
    "numpy",
    "matplotlib",
    "seaborn",
    "sklearn",
    "lightgbm",
    "kagglehub"
   ],
   "mistakes": [
    {
     "step": "agg",
     "title": "Average emission per location (groupby + merge)",
     "text": "This average is computed on **all** years, including 2021 (the validation year), so information from the answers leaks into a feature and the validation MAE looks better than it really is. Safer: compute the average on the 2019–2020 rows only and merge it into both sets. Do what the task says, but you can mention this."
    }
   ]
  }
 ],
 "toolkit": {
  "id": "toolkit",
  "title": "Code toolkit from the labs",
  "ar": "أكواد جاهزة من اللابات",
  "subtitle": "The exam lets you open the academy labs, copy their code and adapt it — here it is, ordered by exam step",
  "repo": "https://github.com/KAUST-Academy/KAUST_Academy_2026_Introduction_To_AI",
  "sections": [
   {
    "id": "eda",
    "title": "EDA & preprocessing (pandas)",
    "ar": "استكشاف البيانات وتجهيزها",
    "source": "EDA cheat sheet (Waleed Mousa) + the exam solutions",
    "items": [
     {
      "title": "Look at the data",
      "code": "df = pd.read_csv('filename.csv')\ndf.head()\ndf.info()\ndf.describe()\ndf.dtypes"
     },
     {
      "title": "Imbalance · missing · duplicates · categorical",
      "code": "df['target'].value_counts(normalize=True)   # imbalance\ndf.isnull().sum()                           # missing values\ndf.duplicated().sum()                       # duplicates\ndf.select_dtypes(include=['object']).columns  # categorical columns"
     },
     {
      "title": "Clean",
      "code": "df.fillna(df.mean(numeric_only=True))   # or df.dropna()\ndf.drop_duplicates()\ndf.drop(columns=['column_name'])"
     },
     {
      "title": "Encode categorical columns",
      "code": "from sklearn.preprocessing import LabelEncoder\n\nfor col in df.select_dtypes(include=['object']).columns:\n    df[col] = LabelEncoder().fit_transform(df[col])"
     },
     {
      "title": "New features: join columns, group averages",
      "code": "df['Location'] = df['latitude'].astype(str) + '_' + df['longitude'].astype(str)\navg = df.groupby('Location')['emission'].mean().reset_index()\navg.columns = ['Location', 'avg_location_emission']\ndf = df.merge(avg, on='Location', how='left')"
     },
     {
      "title": "Plots",
      "code": "df['column'].hist(bins=60)\nplt.scatter(df['longitude'], df['latitude'], c=df['emission']); plt.colorbar()\ndf['column'].value_counts().plot.bar()"
     }
    ]
   },
   {
    "id": "ml",
    "title": "Classical ML (scikit-learn · LightGBM)",
    "ar": "تعلم الآلة التقليدي",
    "source": "Patterns from the Q1 and Q3 solutions",
    "items": [
     {
      "title": "Baselines",
      "code": "# classification: always predict the most common class\nbaseline_pred = [y.value_counts().idxmax()] * len(y)\nprint(f1_score(y, baseline_pred, average='weighted'))\n\n# regression: always predict the median\nprint(mean_absolute_error(y, [y.median()] * len(y)))"
     },
     {
      "title": "K-Fold without shuffling + F1",
      "code": "from sklearn.model_selection import KFold\nfrom sklearn.metrics import f1_score\n\nscores = []\nfor train_index, test_index in KFold(n_splits=5).split(X, y):\n    X_tr, X_te = X.iloc[train_index], X.iloc[test_index]\n    y_tr, y_te = y.iloc[train_index], y.iloc[test_index]\n    model.fit(X_tr, y_tr)\n    scores.append(f1_score(y_te, model.predict(X_te), average='weighted'))\nprint(np.mean(scores))"
     },
     {
      "title": "Time-based split",
      "code": "train = data[data['year'].isin([2019, 2020])]\nvalid = data[data['year'] == 2021]\nfeatures = [c for c in data.columns if c != 'emission']\nX_train, y_train = train[features], train['emission']\nX_valid, y_valid = valid[features], valid['emission']"
     },
     {
      "title": "Models",
      "code": "from sklearn.linear_model import LogisticRegression\nfrom sklearn.ensemble import RandomForestClassifier, VotingClassifier\nfrom lightgbm import LGBMClassifier, LGBMRegressor\n\nmodel = LGBMRegressor(random_state=42, verbose=-1)\nmodel.fit(X_train, y_train)\nprint(mean_absolute_error(y_valid, model.predict(X_valid)))\n\nensemble = VotingClassifier(estimators=[('lr', LogisticRegression(max_iter=10000)),\n                                        ('rf', RandomForestClassifier())], voting='soft')"
     },
     {
      "title": "Feature importance plot",
      "code": "imp = pd.Series(model.feature_importances_, index=X_train.columns).sort_values()\nimp.tail(10).plot.barh()\nplt.title('Feature importance')\nplt.show()"
     }
    ]
   },
   {
    "id": "dl",
    "title": "Deep learning (PyTorch) — Day 4 Lab 1",
    "ar": "التعلم العميق (PyTorch) — لاب اليوم 4 الأول",
    "source": "Day4_Lab1_Images_with_PyTorch.ipynb (MNIST)",
    "items": [
     {
      "title": "Tensors → DataLoader",
      "code": "from torch.utils.data import DataLoader, TensorDataset\n\ntrain_dataset = TensorDataset(X_train, y_train)   # X: float tensor, y: long tensor\ntrain_loader = DataLoader(train_dataset, batch_size=32, shuffle=True)\ntest_loader = DataLoader(TensorDataset(X_test, y_test), batch_size=32, shuffle=False)"
     },
     {
      "title": "Model class (3 layers)",
      "code": "class NN3Layer(nn.Module):\n    def __init__(self, input_dim, hidden_dim, output_dim):\n        super(NN3Layer, self).__init__()\n        self.layer1 = nn.Linear(input_dim, hidden_dim)\n        self.layer2 = nn.Linear(hidden_dim, hidden_dim)\n        self.layer3 = nn.Linear(hidden_dim, output_dim)\n        self.relu = nn.ReLU()\n\n    def forward(self, x):\n        a1 = self.relu(self.layer1(x))\n        a2 = self.relu(self.layer2(a1))\n        return self.layer3(a2)   # logits: CrossEntropyLoss applies softmax itself"
     },
     {
      "title": "Train one epoch",
      "code": "def train_one_epoch(model, optimizer, criterion, train_loader, device):\n    model.train()\n    running_loss = 0.0\n    for X_batch, y_batch in train_loader:\n        X_batch = X_batch.view(X_batch.size(0), -1).to(device)   # flatten\n        y_batch = y_batch.to(device)\n        outputs = model(X_batch)\n        loss = criterion(outputs, y_batch)\n        optimizer.zero_grad()\n        loss.backward()\n        optimizer.step()\n        running_loss += loss.item()\n    return running_loss / len(train_loader)"
     },
     {
      "title": "Validate (loss + accuracy)",
      "code": "def validate(model, criterion, test_loader, device):\n    model.eval()\n    running_loss, correct, total = 0.0, 0, 0\n    with torch.no_grad():\n        for X_batch, y_batch in test_loader:\n            X_batch = X_batch.view(X_batch.size(0), -1).to(device)\n            y_batch = y_batch.to(device)\n            outputs = model(X_batch)\n            running_loss += criterion(outputs, y_batch).item()\n            predicted = torch.argmax(F.softmax(outputs, dim=1), dim=1)\n            correct += (predicted == y_batch).sum().item()\n            total += y_batch.size(0)\n    return running_loss / len(test_loader), correct / total"
     },
     {
      "title": "Run training",
      "code": "device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')\nmodel = NN3Layer(input_dim, hidden_dim, output_dim).to(device)\ncriterion = nn.CrossEntropyLoss()\noptimizer = Adam(model.parameters(), 0.001)\n\nfor epoch in range(num_epochs):\n    train_loss = train_one_epoch(model, optimizer, criterion, train_loader, device)\n    val_loss, val_accuracy = validate(model, criterion, test_loader, device)\n    print(f'Epoch [{epoch+1}/{num_epochs}], Train Loss: {train_loss:.4f}, '\n          f'Val Loss: {val_loss:.4f}, Val Accuracy: {val_accuracy:.4f}')"
     }
    ]
   },
   {
    "id": "unsup",
    "title": "Unsupervised (PCA · t-SNE · K-Means · Autoencoder) — Day 4 Lab 2",
    "ar": "التعلم غير المراقب — لاب اليوم 4 الثاني",
    "source": "Day4_Lab2_UnsupervisedLearning.ipynb (MNIST)",
    "items": [
     {
      "title": "PCA: how many components?",
      "code": "pca_full = PCA(n_components=28*28)\npca_full.fit(X)\ncumulative_variance = np.cumsum(pca_full.explained_variance_ratio_)\nn_components = np.argmax(cumulative_variance >= 0.95) + 1   # keep 95% of the variance"
     },
     {
      "title": "PCA and t-SNE to 2D",
      "code": "X_pca = PCA(n_components=2).fit_transform(X)\nX_tsne = TSNE(n_components=2, random_state=42).fit_transform(X)\nplt.scatter(X_pca[:, 0], X_pca[:, 1], c=y, cmap='tab10')"
     },
     {
      "title": "K-Means + elbow method",
      "code": "wcss = []\nfor k in range(2, 16):\n    kmeans = KMeans(n_clusters=k, random_state=42, n_init=10)\n    kmeans.fit(X_tsne)\n    wcss.append(kmeans.inertia_)\nplt.plot(range(2, 16), wcss, 'bo-')\n\nclusters = KMeans(n_clusters=10, random_state=42, n_init=10).fit_predict(X_tsne)"
     },
     {
      "title": "Autoencoder",
      "code": "class Autoencoder(nn.Module):\n    def __init__(self, latent_dim=32):\n        super(Autoencoder, self).__init__()\n        self.encoder = nn.Sequential(\n            nn.Linear(784, 256), nn.ReLU(),\n            nn.Linear(256, 64), nn.ReLU(),\n            nn.Linear(64, latent_dim), nn.ReLU())\n        self.decoder = nn.Sequential(\n            nn.Linear(latent_dim, 64), nn.ReLU(),\n            nn.Linear(64, 256), nn.ReLU(),\n            nn.Linear(256, 784), nn.Sigmoid())   # pixel values in 0–1\n\n    def forward(self, x):\n        z = self.encoder(x.view(x.size(0), -1))\n        return self.decoder(z).view(x.size(0), 1, 28, 28)"
     }
    ]
   }
  ]
 }
};
