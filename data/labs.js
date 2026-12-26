window.LABS = [
 {
  "id": "sk",
  "day": 1,
  "title": "Scikit-learn basics",
  "colab": "https://colab.research.google.com/github/KAUST-Academy/2026_Introduction_To_AI/blob/main/Labs/Day_1/Day1_Lab1_ScikitLearnBasics.ipynb",
  "ex": [
   {
    "t": "One-hot encode a category",
    "why": "One new 0/1 column for each category. Use it when the categories have no order.",
    "code": "from sklearn.preprocessing import OneHotEncoder\n\nprint('data before encoding:\\n', categories) #show before encoding\n\nonehot_encoder = OneHotEncoder(sparse_output=False)\ndata_onehot_encoded = onehot_encoder.fit_transform(categories)\n\nprint('\\nData after encoding:\\n', data_onehot_encoded) #show after encoding",
    "gaps": [
     "OneHotEncoder",
     "fit_transform"
    ]
   },
   {
    "t": "Standardize the numbers",
    "why": "StandardScaler gives every column mean 0 and standard deviation 1.",
    "code": "from sklearn.preprocessing import StandardScaler\n\nprint('data before scaling:\\n', data_for_scale) #show before scaling\nstandard_scaler = StandardScaler()\ndata_standard_scaled = standard_scaler.fit_transform(data_for_scale)\n\nprint('\\nData after scaling:\\n', data_standard_scaled) #show after scaling",
    "gaps": [
     "StandardScaler",
     "fit_transform"
    ]
   },
   {
    "t": "Split into train and test",
    "why": "stratify=y keeps the same class percentages in both parts.",
    "code": "from sklearn.model_selection import train_test_split\n\n# Use previously generated random data (example: classification data)\nX, y = X_clf.copy(), y_clf.copy()\n\n# split ratio (80% train, 20% test)\nX_train, X_test, y_train, y_test = train_test_split(\n    X, y,\n    test_size=0.2,        # 20% for test, remaining 80% for train\n    random_state=42,      # reproducible output\n    shuffle=True,         # representative splits\n    stratify=y            # preserve class distribution\n)\n# Print shapes",
    "gaps": [
     "train_test_split",
     "test_size",
     "stratify"
    ]
   },
   {
    "t": "Train a classifier",
    "why": "Create, fit, predict: the same three lines for every scikit-learn model.",
    "code": "model = LogisticRegression()     # instantiate\nmodel.fit(X_train, y_train)\ny_pred = model.predict(X_test)",
    "gaps": [
     "LogisticRegression",
     "fit",
     "predict"
    ]
   },
   {
    "t": "Measure a regression model",
    "why": "RMSE is the square root of the MSE, so it has the same unit as y.",
    "code": "# Calculate metrics\nmse = mean_squared_error(y_test, y_pred)\nmae = mean_absolute_error(y_test, y_pred)\nrmse = np.sqrt(mse)\n\nprint(\"MSE :\", mse)\nprint(\"MAE :\", mae)\nprint(\"RMSE:\", rmse)",
    "gaps": [
     "mean_squared_error",
     "mean_absolute_error",
     "sqrt"
    ]
   },
   {
    "t": "Measure a classifier",
    "why": "Compare the true labels first, then the predictions.",
    "code": "# Calculate metrics\naccuracy = accuracy_score(y_test, y_pred)\nprecision = precision_score(y_test, y_pred)\nrecall = recall_score(y_test, y_pred)\nf1 = f1_score(y_test, y_pred)",
    "gaps": [
     "accuracy_score",
     "precision_score",
     "recall_score",
     "f1_score"
    ]
   },
   {
    "t": "Cross-validate with K-Fold",
    "why": "Each row is used for testing exactly once.",
    "code": "from sklearn.model_selection import KFold\n\n# Use previously generated random data (example: regression data)\nX, y = X_reg.copy(), y_reg.copy()\n\n# Define K-Fold Cross Validation\nkf = KFold(n_splits=5, shuffle=True, random_state=42)\n\n# Iterate through folds\nfor fold, (train_idx, test_idx) in enumerate(kf.split(X), start=1):\n    # indexing for each fold\n    X_train, X_test = X.iloc[train_idx], X.iloc[test_idx]\n    y_train, y_test = y.iloc[train_idx], y.iloc[test_idx]\n    # print shapes",
    "gaps": [
     "KFold",
     "n_splits",
     "split",
     "iloc"
    ]
   }
  ],
  "ch": [
   {
    "task": "Use **30%** of the data for the test set instead of 20%.",
    "code": "X_train, X_test, y_train, y_test = train_test_split(\n    X, y, test_size=0.2, random_state=42, stratify=y)",
    "sol": "X_train, X_test, y_train, y_test = train_test_split(\n    X, y, test_size=0.3, random_state=42, stratify=y)",
    "must": [
     "test_size=0?\\.30?[,)]",
     "random_state=42"
    ],
    "why": "test_size is the share of the data kept for testing."
   },
   {
    "task": "Replace the linear model with a **decision tree regressor**. Keep `random_state=42`. Change the import too.",
    "code": "from sklearn.linear_model import LinearRegression\n\nmodel = LinearRegression()\nmodel.fit(X_train, y_train)\ny_pred = model.predict(X_test)",
    "sol": "from sklearn.tree import DecisionTreeRegressor\n\nmodel = DecisionTreeRegressor(random_state=42)\nmodel.fit(X_train, y_train)\ny_pred = model.predict(X_test)",
    "must": [
     "fromsklearn\\.treeimportDecisionTreeRegressor",
     "=DecisionTreeRegressor\\([^)]*random_state=42",
     "\\.fit\\(X_train,y_train\\)",
     "\\.predict\\(X_test\\)"
    ],
    "why": "Only the import and the model line change. fit and predict stay the same."
   },
   {
    "task": "Scale the columns to the range **0 to 1** instead of standardizing them.",
    "code": "from sklearn.preprocessing import StandardScaler\n\nscaler = StandardScaler()\nX_scaled = scaler.fit_transform(X)",
    "sol": "from sklearn.preprocessing import MinMaxScaler\n\nscaler = MinMaxScaler()\nX_scaled = scaler.fit_transform(X)",
    "must": [
     "importMinMaxScaler",
     "=MinMaxScaler\\(\\)",
     "\\.fit_transform\\(X\\)"
    ],
    "why": "MinMaxScaler maps the smallest value to 0 and the largest to 1."
   }
  ]
 },
 {
  "id": "eda",
  "day": 1,
  "title": "EDA and preprocessing: used cars",
  "colab": "https://colab.research.google.com/github/KAUST-Academy/2026_Introduction_To_AI/blob/main/Labs/Day_1/Day1_Lab2_EDA_DataPreprocessing.ipynb",
  "ex": [
   {
    "t": "Find the missing values",
    "why": "isnull().sum() counts the empty cells in each column.",
    "code": "# Analyze missing values\nmissing_percentage = (df_cars.isnull().sum() / len(df_cars)) * 100\nmissing_data = pd.DataFrame({\n    'Column': missing_percentage.index,\n    'Missing_Percentage': missing_percentage.values\n})",
    "gaps": [
     "isnull",
     "sum",
     "DataFrame"
    ]
   },
   {
    "t": "Drop rows without a target",
    "why": "We cannot learn from a car whose price is missing.",
    "code": "# Select relevant columns, we do not select 'model' (too many unique values, too sparse and will hurt the model performance)\ncols = ['price', 'year', 'manufacturer', 'condition', 'cylinders', 'fuel', 'odometer', 'transmission', 'type']\ndf_clean = df_cars[cols].copy()\n\n# Drop rows where target (price) or key features are missing - can't predict without them\ndf_clean = df_clean.dropna(subset=['price', 'year', 'odometer'])",
    "gaps": [
     "copy",
     "dropna",
     "subset"
    ]
   },
   {
    "t": "Fill the other missing values",
    "why": "Text columns get \"unknown\". A discrete number gets the most common value, the mode.",
    "code": "# Fill categorical columns with 'unknown' - missing likely means \"not specified\"\nfor col in ['manufacturer', 'condition', 'fuel', 'transmission', 'type']:\n    df_clean[col] = df_clean[col].fillna('unknown')\n\ndf_clean['cylinders'] = df_clean['cylinders'].fillna(df_clean['cylinders'].mode()[0])",
    "gaps": [
     "fillna",
     "mode"
    ]
   },
   {
    "t": "Encode the text columns",
    "why": "Models need numbers, so every category becomes an integer.",
    "code": "# Encode categorical columns - converts text to integers\ncategorical_cols = ['manufacturer', 'condition', 'cylinders', 'fuel', 'transmission', 'type']\nfor col in categorical_cols:\n    le = LabelEncoder()\n    df_clean[col] = le.fit_transform(df_clean[col].astype(str))\n\ndf_clean.head()",
    "gaps": [
     "LabelEncoder",
     "fit_transform",
     "astype"
    ]
   },
   {
    "t": "Define X and y, then split",
    "why": "X holds the features and y holds the price we predict.",
    "code": "# Define features (X) and target (y)\nfeature_cols = ['year', 'odometer', 'age', 'miles_per_year',\n                'manufacturer', 'condition', 'cylinders', 'fuel', 'transmission', 'type',\n             'age_x_miles_per_year']\nX = df_clean[feature_cols]\ny = df_clean['price']\n\n# Train-test split (80% train, 20% test)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)",
    "gaps": [
     "feature_cols",
     "train_test_split",
     "random_state"
    ]
   },
   {
    "t": "Scale: fit on train only",
    "why": "The test set only gets transform. Fitting on it would leak information.",
    "code": "scaler = StandardScaler()\nX_train_scaled = scaler.fit_transform(X_train)\nX_test_scaled = scaler.transform(X_test)",
    "gaps": [
     "StandardScaler",
     "fit_transform",
     "transform"
    ]
   },
   {
    "t": "Train a random forest",
    "why": "n_estimators is the number of trees.",
    "code": "# Train Random Forest Regressor\nmodel = RandomForestRegressor(n_estimators=100, max_depth=20, random_state=42, n_jobs=-1)\nmodel.fit(X_train_scaled, y_train)",
    "gaps": [
     "RandomForestRegressor",
     "n_estimators",
     "max_depth",
     "fit"
    ]
   },
   {
    "t": "Predict and evaluate",
    "why": "MAE is the average error in dollars.",
    "code": "# Predict and evaluate\ny_pred = model.predict(X_test_scaled)\n\nmae = mean_absolute_error(y_test, y_pred)\nrmse = np.sqrt(mean_squared_error(y_test, y_pred))",
    "gaps": [
     "predict",
     "mean_absolute_error",
     "sqrt"
    ]
   }
  ],
  "ch": [
   {
    "task": "This code **leaks** information from the test set. Fix the last line.",
    "code": "scaler = StandardScaler()\nX_train_scaled = scaler.fit_transform(X_train)\nX_test_scaled = scaler.fit_transform(X_test)",
    "sol": "scaler = StandardScaler()\nX_train_scaled = scaler.fit_transform(X_train)\nX_test_scaled = scaler.transform(X_test)",
    "must": [
     "scaler\\.fit_transform\\(X_train\\)",
     "X_test_scaled=scaler\\.transform\\(X_test\\)"
    ],
    "why": "Learn the mean and the spread from the training set only, then apply them to the test set."
   },
   {
    "task": "Fill the missing `odometer` values with the **median** instead of dropping those rows.",
    "code": "df_clean = df_clean.dropna(subset=['odometer'])",
    "sol": "df_clean['odometer'] = df_clean['odometer'].fillna(df_clean['odometer'].median())",
    "must": [
     "df_clean\\['odometer'\\]=df_clean\\['odometer'\\]\\.fillna\\(df_clean\\['odometer'\\]\\.median\\(\\)\\)"
    ],
    "why": "The median is not pulled by a few very large values, so it is safer than the mean here."
   },
   {
    "task": "Train the forest with **300 trees** and a maximum depth of **10**.",
    "code": "model = RandomForestRegressor(n_estimators=100, max_depth=20, random_state=42, n_jobs=-1)\nmodel.fit(X_train_scaled, y_train)",
    "sol": "model = RandomForestRegressor(n_estimators=300, max_depth=10, random_state=42, n_jobs=-1)\nmodel.fit(X_train_scaled, y_train)",
    "must": [
     "n_estimators=300\\b",
     "max_depth=10\\b",
     "\\.fit\\(X_train_scaled,y_train\\)"
    ],
    "why": "A smaller max_depth makes each tree simpler, which reduces overfitting."
   }
  ]
 },
 {
  "id": "reg",
  "day": 2,
  "title": "Regression: advertising and sales",
  "colab": "https://colab.research.google.com/github/KAUST-Academy/2026_Introduction_To_AI/blob/main/Labs/Day_2/Day2_Lab1_Regression.ipynb",
  "ex": [
   {
    "t": "Scale the features, not the target",
    "why": "The target \"Sales\" is removed from the list before scaling.",
    "code": "from sklearn.preprocessing import MinMaxScaler\n\nfeatures = df.columns.drop(\"Sales\")  # DON'T SCALE THE TARGET\n\nscaler = MinMaxScaler()\ndf[features] = scaler.fit_transform(df[features])",
    "gaps": [
     "drop",
     "MinMaxScaler",
     "fit_transform"
    ]
   },
   {
    "t": "Separate X and y",
    "why": "axis=1 means: drop a column, not a row.",
    "code": "X = df.drop(\"Sales\", axis=1).astype(float)\ny = df['Sales'].astype(float)",
    "gaps": [
     "drop",
     "axis"
    ]
   },
   {
    "t": "Write the MSE cost",
    "why": "Error, square, sum, then divide by 2m, as in Andrew's videos.",
    "code": "# Mean Squared Error in NumPy\ndef mean_squared_error(y, y_hat):\n  return (1 / (2 * len(y))) * np.sum((y_hat - y) ** 2)",
    "gaps": [
     "len",
     "sum"
    ]
   },
   {
    "t": "Write gradient descent",
    "why": "Predict, find the gradient, step in the opposite direction, save the loss.",
    "code": "def gradient_descent(X, y, learning_rate, n_iters=500):\n  m, n = X.shape  # m rows, n columns (dimensions)\n  theta = np.zeros(n)\n  losses = []\n\n  for _ in tqdm(range(n_iters), desc=\"Training Linear Regression\"):\n    y_hat = np.dot(X, theta)\n    gradient = np.dot(X.T, (y_hat - y)) / m\n    theta -= learning_rate * gradient\n\n    loss = mean_squared_error(y, y_hat)\n    losses.append(loss)\n\n  return theta, losses",
    "gaps": [
     "zeros",
     "dot",
     "T",
     "learning_rate",
     "gradient"
    ]
   },
   {
    "t": "List the models to compare",
    "why": "alpha is the regularization strength of Ridge and Lasso.",
    "code": "models = {\n  \"Ridge Regression\": Ridge(alpha=1.0, max_iter=10000),\n  \"LASSO Regression\": Lasso(alpha=1.0,  max_iter=10000),\n  \"Support Vector Machine\": SVR(kernel='rbf'),\n  \"Decision Tree Regressor\": DecisionTreeRegressor(max_depth=10),\n  \"Random Forest Regressor\": RandomForestRegressor(n_estimators=200),\n  \"LightGBM\": LGBMRegressor(verbose=-1),\n  \"CatBoost\": CatBoostRegressor(verbose=0)\n}",
    "gaps": [
     "Ridge",
     "Lasso",
     "SVR",
     "DecisionTreeRegressor",
     "RandomForestRegressor"
    ]
   },
   {
    "t": "Train them all with K-Fold",
    "why": "Two loops: every fold, then every model.",
    "code": "kf = KFold(n_splits=5, shuffle=True, random_state=42)\n\nfor fold_idx, (train_index, test_index) in enumerate(kf.split(X)):\n\n  X_train, X_test = X.iloc[train_index], X.iloc[test_index]\n  y_train, y_test = y.iloc[train_index], y.iloc[test_index]\n\n  for model_name, model in models.items():\n\n    # Train\n    model.fit(X_train, y_train)\n\n    # Predict\n    y_pred = model.predict(X_test)\n\n    # Calculate metrics\n    mse = sklearn_mse(y_test, y_pred)\n    rmse = np.sqrt(mse)\n    r2 = r2_score(y_test, y_pred)",
    "gaps": [
     "KFold",
     "items",
     "fit",
     "predict",
     "r2_score"
    ]
   },
   {
    "t": "Compare with a baseline",
    "why": "A useful model must beat \"always predict the mean\".",
    "code": "baseline_pred = np.full_like(y, y.mean())\n\n# Evaluate the baseline\nbaseline_mse = sklearn_mse(y, baseline_pred)\nbaseline_rmse = np.sqrt(baseline_mse)\nbaseline_r2 = r2_score(y, baseline_pred)",
    "gaps": [
     "full_like",
     "mean",
     "r2_score"
    ]
   }
  ],
  "ch": [
   {
    "task": "Make the Ridge model **more regularized**: set alpha to **10**.",
    "code": "model = Ridge(alpha=1.0, max_iter=10000)\nmodel.fit(X_train, y_train)",
    "sol": "model = Ridge(alpha=10, max_iter=10000)\nmodel.fit(X_train, y_train)",
    "must": [
     "Ridge\\(.*alpha=10(\\.0)?[,)]"
    ],
    "why": "A larger alpha gives smaller weights. Too large, and the model underfits."
   },
   {
    "task": "You want some weights to become **exactly zero** (feature selection). Change the model. Keep `alpha=1.0`.",
    "code": "model = Ridge(alpha=1.0)\nmodel.fit(X_train, y_train)",
    "sol": "model = Lasso(alpha=1.0)\nmodel.fit(X_train, y_train)",
    "must": [
     "=Lasso\\(alpha=1(\\.0)?\\)"
    ],
    "why": "Lasso (L1) can set weights to zero. Ridge (L2) only makes them small."
   },
   {
    "task": "The update moves **uphill**, so the loss grows. Fix the one wrong line.",
    "code": "y_hat = np.dot(X, theta)\ngradient = np.dot(X.T, (y_hat - y)) / m\ntheta += learning_rate * gradient",
    "sol": "y_hat = np.dot(X, theta)\ngradient = np.dot(X.T, (y_hat - y)) / m\ntheta -= learning_rate * gradient",
    "must": [
     "theta(-=learning_rate\\*gradient|=theta-learning_rate\\*gradient)",
     "\\(y_hat-y\\)"
    ],
    "why": "The gradient points where the loss grows, so we subtract it."
   }
  ]
 },
 {
  "id": "bin",
  "day": 2,
  "title": "Binary classification: campus placement",
  "colab": "https://colab.research.google.com/github/KAUST-Academy/2026_Introduction_To_AI/blob/main/Labs/Day_2/Day2_Lab2_BinaryClassification.ipynb",
  "ex": [
   {
    "t": "Turn the target into 0 and 1",
    "why": "map replaces each word with a number.",
    "code": "# First, let's convert the target variable to numeric\n# status: Placed = 1, Not Placed = 0\ndf['status'] = df['status'].map({'Placed': 1, 'Not Placed': 0})\n\n# Drop unnecessary columns\ndf = df.drop(['salary', 'sl_no'], axis=1)",
    "gaps": [
     "map",
     "drop",
     "axis"
    ]
   },
   {
    "t": "Check the class balance",
    "why": "normalize=True shows percentages instead of counts.",
    "code": "# 1. Is the target imbalanced?\ndef check_target_imbalance(df, target_column):\n  print(df[target_column].value_counts(normalize=True))\n  sns.countplot(x=df[target_column])\n  plt.title(\"Target Distribution\")\n  plt.show()\n\ncheck_target_imbalance(df, \"status\")",
    "gaps": [
     "value_counts",
     "countplot",
     "show"
    ]
   },
   {
    "t": "Encode the text columns",
    "why": "A new encoder for each column.",
    "code": "from sklearn.preprocessing import LabelEncoder\n\nlabel_encoders = {}\nfor col in categorical_cols:\n  le = LabelEncoder()\n  df[col] = le.fit_transform(df[col])\n  label_encoders[col] = le\n\ndf",
    "gaps": [
     "LabelEncoder",
     "fit_transform"
    ]
   },
   {
    "t": "Scale the numeric columns",
    "why": "The target \"status\" is dropped from the list first.",
    "code": "from sklearn.preprocessing import StandardScaler\n\nnumerical_cols = df.select_dtypes(include=[\"int64\", \"float64\"]).columns.drop(\"status\")  # DON'T SCALE THE TARGET\n\nscaler = StandardScaler()\ndf[numerical_cols] = scaler.fit_transform(df[numerical_cols])",
    "gaps": [
     "select_dtypes",
     "drop",
     "StandardScaler",
     "fit_transform"
    ]
   },
   {
    "t": "Write the sigmoid",
    "why": "It turns any number into a probability between 0 and 1.",
    "code": "# sigmoid in NumPy\ndef sigmoid(z):\n  return 1 / (1 + np.exp(-z))",
    "gaps": [
     "exp",
     "return"
    ]
   },
   {
    "t": "Write binary cross-entropy",
    "why": "clip keeps the values away from 0, because log(0) is not defined.",
    "code": "# BCE in NumPy\ndef binary_cross_entropy(y, y_hat):\n  epsilon = 1e-15\n  y_hat = np.clip(y_hat, epsilon, 1 - epsilon)\n\n  loss = -1/len(y) * np.sum(y * np.log(y_hat) + (1 - y) * np.log(1 - y_hat))\n  return loss",
    "gaps": [
     "clip",
     "log",
     "sum"
    ]
   },
   {
    "t": "Train logistic regression",
    "why": "The same loop as linear regression, with a sigmoid added.",
    "code": "def gradient_descent(X, y, learning_rate, n_iters=500):\n  m, n = X.shape # m rows, n columns (dimensions)\n  theta = np.zeros(n)\n  losses = []\n\n  for _ in tqdm(range(n_iters), desc=\"Training Logistic Regression\"):\n    z = np.dot(X, theta)\n    y_hat = sigmoid(z)\n    gradient = np.dot(X.T, (y_hat - y)) / m\n    theta -= learning_rate * gradient\n\n    loss = binary_cross_entropy(y, y_hat)\n    losses.append(loss)\n\n  return theta, losses",
    "gaps": [
     "zeros",
     "dot",
     "sigmoid",
     "learning_rate",
     "binary_cross_entropy"
    ]
   },
   {
    "t": "Turn probabilities into classes",
    "why": "0.5 is the threshold: above it we predict class 1.",
    "code": "# Validate\ny_pred_proba = sigmoid(np.dot(X_test, theta))\ny_pred = (y_pred_proba >= 0.5).astype(int)\n\n# Calculate evaluation metrics\naccuracy = accuracy_score(y_test, y_pred)\nprecision = precision_score(y_test, y_pred, zero_division=0)\nrecall = recall_score(y_test, y_pred, zero_division=0)\nf1 = f1_score(y_test, y_pred, zero_division=0)",
    "gaps": [
     "sigmoid",
     "astype",
     "accuracy_score",
     "recall_score"
    ]
   },
   {
    "t": "Compare with the majority class",
    "why": "If 69% are placed, always saying \"placed\" already gives 69% accuracy.",
    "code": "# Calculate the majority class baseline\nmajority_class = y.value_counts().idxmax()\nbaseline_pred = [majority_class] * len(y)\n\n# Evaluate the baseline\nbaseline_accuracy = accuracy_score(y, baseline_pred)",
    "gaps": [
     "value_counts",
     "idxmax",
     "accuracy_score"
    ]
   }
  ],
  "ch": [
   {
    "task": "Missing a positive is very costly. Lower the threshold to **0.3**.",
    "code": "y_pred_proba = sigmoid(np.dot(X_test, theta))\ny_pred = (y_pred_proba >= 0.5).astype(int)",
    "sol": "y_pred_proba = sigmoid(np.dot(X_test, theta))\ny_pred = (y_pred_proba >= 0.3).astype(int)",
    "must": [
     "y_pred_proba>=?0?\\.30?\\)\\.astype\\(int\\)"
    ],
    "why": "A lower threshold finds more positives: recall goes up and precision usually goes down."
   },
   {
    "task": "Change the SVM to a **linear** kernel with `C=1`.",
    "code": "model = SVC(kernel='rbf', C=0.75)\nmodel.fit(X_train, y_train)",
    "sol": "model = SVC(kernel='linear', C=1)\nmodel.fit(X_train, y_train)",
    "must": [
     "SVC\\(.*kernel='linear'",
     "C=1(\\.0)?[,)]"
    ],
    "why": "C controls the soft margin: a larger C accepts fewer mistakes."
   },
   {
    "task": "Use **5 neighbours** in k-NN.",
    "code": "model = KNeighborsClassifier(n_neighbors=3)\nmodel.fit(X_train, y_train)",
    "sol": "model = KNeighborsClassifier(n_neighbors=5)\nmodel.fit(X_train, y_train)",
    "must": [
     "KNeighborsClassifier\\(n_neighbors=5\\)"
    ],
    "why": "A larger k gives a smoother boundary."
   }
  ]
 },
 {
  "id": "multi",
  "day": 2,
  "title": "Multi-class classification: air quality",
  "colab": "https://colab.research.google.com/github/KAUST-Academy/2026_Introduction_To_AI/blob/main/Labs/Day_2/Day2_Lab3_MultiClassClassification.ipynb",
  "ex": [
   {
    "t": "Scale the numeric columns",
    "why": "Never scale the target column.",
    "code": "from sklearn.preprocessing import MinMaxScaler\n\n# Pick only the numerical columns, NOT the target\nnumerical_cols = df.select_dtypes(include=[\"number\"]).columns.drop(\"Air Quality\")\n\nscaler = MinMaxScaler()\n\n# scale the `numerical_cols`\ndf[numerical_cols] = scaler.fit_transform(df[numerical_cols])",
    "gaps": [
     "select_dtypes",
     "MinMaxScaler",
     "fit_transform"
    ]
   },
   {
    "t": "Write softmax",
    "why": "The class probabilities of each row add up to 1.",
    "code": "# The softmax function\ndef softmax(z):\n  z_shifted = z - np.max(z, axis=1, keepdims=True)\n  exp_z = np.exp(z_shifted)\n  return exp_z / np.sum(exp_z, axis=1, keepdims=True)",
    "gaps": [
     "max",
     "exp",
     "sum",
     "keepdims"
    ]
   },
   {
    "t": "Write categorical cross-entropy",
    "why": "Only the probability of the true class counts.",
    "code": "# Categorical cross entropy loss function using NumPy\ndef categorical_cross_entropy(y, y_hat):\n  epsilon = 1e-15\n  y_hat = np.clip(y_hat, epsilon, 1 - epsilon)\n\n  loss = -np.mean(np.sum(y * np.log(y_hat), axis=1))\n  return loss",
    "gaps": [
     "clip",
     "mean",
     "log"
    ]
   },
   {
    "t": "One-hot encode the labels",
    "why": "A row of zeros with a 1 at the true class.",
    "code": "def one_hot_encode(y, num_classes):\n    y = np.array(y)\n    m = len(y)\n    one_hot = np.zeros((m, num_classes))\n\n    # 2. Go through each sample one by one\n    for i in range(m):\n        # Identify which class this sample belongs to\n        class_label = int(y[i])\n\n        # In this row (i), set the specific class column to 1\n        one_hot[i, class_label] = 1\n\n    return one_hot",
    "gaps": [
     "zeros",
     "class_label",
     "return"
    ]
   },
   {
    "t": "Define the models",
    "why": "SVC, k-NN, trees and boosting all share fit and predict.",
    "code": "models = {\n  \"LR\": LogisticRegression(\n      max_iter=1000\n  ),\n  \"KNN\": KNeighborsClassifier(\n      n_neighbors=3,\n  ),\n  \"SVM\": SVC(\n      kernel='rbf',\n      C=1.0\n  ),\n  \"Decision Tree\": DecisionTreeClassifier(\n      max_depth=16\n  ),\n  \"Random Forest\": RandomForestClassifier(\n      n_estimators=200,\n      max_depth=10\n  ),\n  \"XGBoost\": XGBClassifier(\n      verbosity=0,\n      n_estimators=280,\n      max_depth=10,\n  ),\n  \"CatBoost\": CatBoostClassifier(\n      verbose=0,\n      n_estimators=200,\n      max_depth=4\n  )\n}",
    "gaps": [
     "LogisticRegression",
     "n_neighbors",
     "SVC",
     "max_depth",
     "n_estimators"
    ]
   },
   {
    "t": "Train with stratified folds",
    "why": "With more than two classes, f1_score needs average='macro' or similar.",
    "code": "for fold_idx, (train_index, test_index) in enumerate(skf.split(X, y)):\n\n  # Get the train & test split for this fold\n  X_train, X_test = X.iloc[train_index], X.iloc[test_index]\n  y_train, y_test = y.iloc[train_index], y.iloc[test_index]\n\n  # Train & Validate Models\n  for model_name, model in models.items():\n\n    # Fit the model on train data\n    model.fit(X_train, y_train)\n\n    y_pred = model.predict(X_test)\n\n    # Calculate evaluation metrics\n    accuracy = accuracy_score(y_test, y_pred)\n    f1 = f1_score(y_test, y_pred, average='macro')\n\n    results[model_name]['accuracy'].append(accuracy)\n    results[model_name]['f1'].append(f1)",
    "gaps": [
     "iloc",
     "fit",
     "predict",
     "f1_score",
     "average"
    ]
   }
  ],
  "ch": [
   {
    "task": "The target has four classes, so this line fails. Fix it with the **macro** average.",
    "code": "f1 = f1_score(y_test, y_pred)",
    "sol": "f1 = f1_score(y_test, y_pred, average='macro')",
    "must": [
     "f1_score\\(y_test,y_pred,average='macro'\\)"
    ],
    "why": "Macro calculates F1 for each class, then takes the plain average."
   },
   {
    "task": "Keep the class percentages equal in every fold. Change the splitter **and** the split call.",
    "code": "kf = KFold(n_splits=3, shuffle=True, random_state=42)\nfor train_index, test_index in kf.split(X):\n    X_train, X_test = X.iloc[train_index], X.iloc[test_index]",
    "sol": "kf = StratifiedKFold(n_splits=3, shuffle=True, random_state=42)\nfor train_index, test_index in kf.split(X, y):\n    X_train, X_test = X.iloc[train_index], X.iloc[test_index]",
    "must": [
     "=StratifiedKFold\\(",
     "\\.split\\(X,y\\)"
    ],
    "why": "StratifiedKFold must see y, so split takes X and y."
   }
  ]
 },
 {
  "id": "torch",
  "day": 3,
  "title": "PyTorch basics",
  "colab": "https://colab.research.google.com/github/KAUST-Academy/2026_Introduction_To_AI/blob/main/Labs/Day_3/Day3_Lab1_PyTorchBasics.ipynb",
  "ex": [
   {
    "t": "Change the shape of a tensor",
    "why": "-1 in view means: work out this size for me.",
    "code": "import torch\n\n# 1️⃣ Flatten - Convert any shape to (batch_size, features)\nx = torch.randn(32, 3, 28, 28)\nx_flat = x.flatten(start_dim=1)\n\n# 2️⃣ Squeeze - Remove dimensions with size 1\nx = torch.randn(1, 3, 28, 28)\nx_sq = x.squeeze()\n\n# 3️⃣ Unsqueeze - Add a new dimension of size 1\nx = torch.randn(3, 28, 28)\nx_unsq = x.unsqueeze(0)\n\n# 4️⃣ View - Reshape freely while keeping same number of elements\nx = torch.randn(32, 28, 28, 3)\nx_view = x.view(32, -1)  # Flatten all except batch",
    "gaps": [
     "flatten",
     "squeeze",
     "unsqueeze",
     "view"
    ]
   },
   {
    "t": "Choose GPU or CPU",
    "why": "The model and the data must be on the same device.",
    "code": "# Automatically select CPU or GPU\ndevice = torch.device(\"cuda\" if torch.cuda.is_available() else \"cpu\")\n\nx_gpu = x.to(device)",
    "gaps": [
     "device",
     "is_available",
     "to"
    ]
   },
   {
    "t": "Turn arrays into tensors",
    "why": "Features use float32.",
    "code": "# transform to tensors\nX_train = torch.tensor(X_train, dtype=torch.float32)\nX_test  = torch.tensor(X_test, dtype=torch.float32)\ny_train = torch.tensor(y_train, dtype=torch.float32)\ny_test  = torch.tensor(y_test, dtype=torch.float32)\n\n# Each item in the dataset is returned as (X[i], y[i])\ntrain_dataset = TensorDataset(X_train, y_train)\ntest_dataset = TensorDataset(X_test, y_test)",
    "gaps": [
     "tensor",
     "float32",
     "TensorDataset"
    ]
   },
   {
    "t": "Make the data loaders",
    "why": "Shuffle the training data, not the test data.",
    "code": "from torch.utils.data import DataLoader\n\ntrain_loader = DataLoader(\n    train_dataset,\n    batch_size=32,\n    shuffle=True,\n    num_workers=2\n)\ntest_loader = DataLoader(\n    test_dataset,\n    batch_size=32,\n    shuffle=False,\n    num_workers=2\n)",
    "gaps": [
     "DataLoader",
     "batch_size",
     "shuffle"
    ]
   },
   {
    "t": "Build a two-layer network",
    "why": "Layers go in __init__. The order of the calculation goes in forward.",
    "code": "class NN2Layer(nn.Module):\n\n    def __init__(self, input_dim, hidden_dim):\n\n        super(NN2Layer, self).__init__()\n        # input_dim = num of features, hidden_dim = num of neurons\n        self.layer1 = nn.Linear(input_dim, hidden_dim)\n        # hidden_dim = num of neurons, Output for binary classification is 1\n        self.layer2 = nn.Linear(hidden_dim, 1)\n\n        # non-linearity activation function\n        self.relu = nn.ReLU()\n        # output activation function\n        self.sigmoid = nn.Sigmoid()\n\n    def forward(self, x):\n        z1 = self.layer1(x)\n        a1 = self.relu(z1)\n        z2 = self.layer2(a1)\n        a2 = self.sigmoid(z2)\n        return a2",
    "gaps": [
     "Module",
     "super",
     "Linear",
     "ReLU",
     "Sigmoid",
     "forward"
    ]
   },
   {
    "t": "Write the training loop",
    "why": "Clear the gradients, go backward, take a step.",
    "code": "def train_one_epoch(model, optimizer, criterion, train_loader, device):\n    # Set the model to training mode\n    model.train()\n\n    running_loss = 0.0\n\n    for X_batch, y_batch in train_loader:\n        # Move batch to the selected device\n        X_batch = X_batch.to(device)\n        y_batch = y_batch.view(-1, 1).to(device)\n\n        # Forward pass\n        outputs = model(X_batch)\n        loss = criterion(outputs, y_batch)\n\n        # Backward pass & optimization\n        optimizer.zero_grad()   # Clear previous gradients\n        loss.backward()         # Compute gradients\n        optimizer.step()        # Update model parameters\n\n        running_loss += loss.item()\n\n    # Average loss over all batches\n    avg_loss = running_loss / len(train_loader)\n\n    return avg_loss",
    "gaps": [
     "train",
     "criterion",
     "zero_grad",
     "backward",
     "step"
    ]
   },
   {
    "t": "Write the validation loop",
    "why": "eval and no_grad: we measure, we do not learn.",
    "code": "def validate(model, criterion, test_loader, device):\n    # Set the model to evaluation mode\n    model.eval()\n\n    running_loss = 0.0\n    correct = 0\n    total = 0\n\n    with torch.no_grad():  # Disable gradient computation\n        for X_batch, y_batch in test_loader:\n            # Move batch to the selected device\n            X_batch = X_batch.to(device)\n            y_batch = y_batch.view(-1, 1).to(device)\n\n            # Forward pass\n            outputs = model(X_batch)\n            loss = criterion(outputs, y_batch)\n            running_loss += loss.item()\n\n            # Binary predictions\n            predicted = (outputs > 0.5).float()\n\n            # Accuracy calculation\n            correct += (predicted == y_batch).sum().item()\n            total += y_batch.size(0)\n\n    avg_loss = running_loss / len(test_loader)\n    accuracy = correct / total\n\n    return avg_loss, accuracy",
    "gaps": [
     "eval",
     "no_grad",
     "criterion",
     "item"
    ]
   },
   {
    "t": "Set up the model, loss and optimizer",
    "why": "BCELoss goes with one sigmoid output.",
    "code": "num_epochs = 50\nlearning_rate = 0.001\n\n# Model, Criterion, Optimizer\ninput_dim = X_train.shape[1]\nhidden_dim = 10\nmodel =NN2Layer(input_dim, hidden_dim).to(device)\ncriterion = nn.BCELoss()\noptimizer = Adam(model.parameters(), lr=learning_rate)",
    "gaps": [
     "NN2Layer",
     "BCELoss",
     "Adam",
     "parameters"
    ]
   }
  ],
  "ch": [
   {
    "task": "The gradients from old batches are never cleared. **Add the missing line.**",
    "code": "outputs = model(X_batch)\nloss = criterion(outputs, y_batch)\nloss.backward()\noptimizer.step()",
    "sol": "outputs = model(X_batch)\nloss = criterion(outputs, y_batch)\noptimizer.zero_grad()\nloss.backward()\noptimizer.step()",
    "must": [
     "optimizer\\.zero_grad\\(\\)[\\s\\S]*loss\\.backward\\(\\)[\\s\\S]*optimizer\\.step\\(\\)"
    ],
    "why": "PyTorch adds new gradients to the old ones unless you clear them."
   },
   {
    "task": "Change the optimizer from Adam to **SGD** with momentum **0.9**. Keep the learning rate 0.001.",
    "code": "from torch.optim import Adam\noptimizer = Adam(model.parameters(), lr=0.001)",
    "sol": "from torch.optim import SGD\noptimizer = SGD(model.parameters(), lr=0.001, momentum=0.9)",
    "must": [
     "=(torch\\.optim\\.)?SGD\\(model\\.parameters\\(\\)",
     "lr=0?\\.001\\b",
     "momentum=0?\\.9\\b"
    ],
    "why": "Momentum keeps part of the last step, so training moves more smoothly."
   },
   {
    "task": "Change the network output from 1 value to **3 classes**, and use the matching loss.",
    "code": "self.layer2 = nn.Linear(hidden_dim, 1)\ncriterion = nn.BCELoss()",
    "sol": "self.layer2 = nn.Linear(hidden_dim, 3)\ncriterion = nn.CrossEntropyLoss()",
    "must": [
     "nn\\.Linear\\(hidden_dim,3\\)",
     "nn\\.CrossEntropyLoss\\(\\)"
    ],
    "why": "CrossEntropyLoss takes the raw scores (logits) and applies softmax itself. So also remove the sigmoid."
   }
  ]
 },
 {
  "id": "tab",
  "day": 3,
  "title": "Tabular data with PyTorch: weather",
  "colab": "https://colab.research.google.com/github/KAUST-Academy/2026_Introduction_To_AI/blob/main/Labs/Day_3/Day3_Lab2_Tabular_With_Pytorch.ipynb",
  "ex": [
   {
    "t": "Encode the text columns",
    "why": "object columns hold text.",
    "code": "categorical_cols = df.select_dtypes(include=[\"object\"]).columns\nfor col in categorical_cols:\n    le = LabelEncoder()\n    df[col] = le.fit_transform(df[col])",
    "gaps": [
     "select_dtypes",
     "LabelEncoder",
     "fit_transform"
    ]
   },
   {
    "t": "Split and make tensors",
    "why": "Class labels must be long, features float32.",
    "code": "# split features from targets\nX = df.drop(\"Weather Type\",axis=1)\ny = df['Weather Type']\n\n# Split the dataset into training and testing sets\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)\n\n# transform to tensors\nX_train = torch.tensor(X_train.values, dtype=torch.float32)\nX_test  = torch.tensor(X_test.values, dtype=torch.float32)\ny_train = torch.tensor(y_train.values, dtype=torch.long)\ny_test  = torch.tensor(y_test.values, dtype=torch.long)",
    "gaps": [
     "drop",
     "stratify",
     "float32",
     "long"
    ]
   },
   {
    "t": "Make datasets and loaders",
    "why": "TensorDataset pairs each row with its label.",
    "code": "# Create TensorDatasets for training and testing\ntrain_dataset = TensorDataset(X_train, y_train)\ntest_dataset = TensorDataset(X_test, y_test)\n\n# Create Dataloaders to train and test data in batches\ntrain_loader = DataLoader(train_dataset, batch_size=32, shuffle=True)\ntest_loader = DataLoader(test_dataset, batch_size=32, shuffle=False)",
    "gaps": [
     "TensorDataset",
     "DataLoader",
     "shuffle"
    ]
   },
   {
    "t": "Build the four-layer network",
    "why": "No softmax here: CrossEntropyLoss does it.",
    "code": "class NN4Layer(nn.Module):\n\n    def __init__(self, input_dim, hidden_dim, output_dim):\n        super(NN4Layer, self).__init__()\n\n        # First linear layer: input features -> hidden layer\n        self.layer1 = nn.Linear(input_dim, hidden_dim)\n\n        # Second linear layer: hidden layer -> hidden layer\n        self.layer2 = nn.Linear(hidden_dim, hidden_dim)\n\n        # Third linear layer: hidden layer -> hidden layer\n        self.layer3 = nn.Linear(hidden_dim, hidden_dim)\n\n        # Output layer: hidden layer -> number of classes (logits)\n        self.layer4 = nn.Linear(hidden_dim, output_dim)\n\n        self.relu = nn.ReLU()\n\n    # Defines how input data flows through the network\n    def forward(self, x):\n        # First hidden layer\n        a1 = self.relu(self.layer1(x))\n\n        # Second hidden layer\n        a2 = self.relu(self.layer2(a1))\n\n        # Third hidden layer\n        a3 = self.relu(self.layer3(a2))\n\n        # Output layer (raw scores / logits)\n        output = self.layer4(a3)  # we said we'll use softmax, where is it? ¯\\(ツ)/¯\n\n        return output",
    "gaps": [
     "Module",
     "Linear",
     "ReLU",
     "output_dim",
     "forward"
    ]
   },
   {
    "t": "Write the training loop",
    "why": "The same five actions in every PyTorch project.",
    "code": "def train_one_epoch(model, optimizer, criterion, train_loader, device):\n    # Set the model to training mode\n    model.train()\n\n    running_loss = 0.0\n\n    for X_batch, y_batch in train_loader:\n        # Move batch to the selected device\n        X_batch = X_batch.to(device)         # shape: (batch_size, num_features)\n        y_batch = y_batch.to(device)         # shape: (batch_size,)\n\n        # Forward pass (outputs are logits)\n        outputs = model(X_batch)             # shape: (batch_size, num_classes)\n        loss = criterion(outputs, y_batch)\n\n        # Backward pass & optimization\n        optimizer.zero_grad()   # Clear previous gradients\n        loss.backward()         # Compute gradients\n        optimizer.step()        # Update model parameters\n\n        running_loss += loss.item()\n\n    # Average loss over all batches\n    avg_loss = running_loss / len(train_loader)\n\n    return avg_loss",
    "gaps": [
     "train",
     "zero_grad",
     "backward",
     "step",
     "item"
    ]
   },
   {
    "t": "Write the validation loop",
    "why": "argmax picks the class with the highest probability.",
    "code": "def validate(model, criterion, test_loader, device):\n    # Set the model to evaluation mode\n    model.eval()\n\n    running_loss = 0.0\n    correct = 0\n    total = 0\n\n    with torch.no_grad():\n        for X_batch, y_batch in test_loader:\n            # Move data to device\n            X_batch = X_batch.to(device)     # shape: (batch_size, num_features)\n            y_batch = y_batch.to(device)     # shape: (batch_size,)\n\n            # Forward pass\n            outputs = model(X_batch)         # shape: (batch_size, num_classes)\n            loss = criterion(outputs, y_batch)\n            running_loss += loss.item()\n\n            # Apply Softmax to get probabilities\n            probabilities = F.softmax(outputs, dim=1)\n\n            # Pick the classes with highest probabilities\n            predicted = torch.argmax(probabilities, dim=1)\n\n            # Accuracy calculation\n            correct += (predicted == y_batch).sum().item()\n            total += y_batch.size(0)\n\n    avg_loss = running_loss / len(test_loader)\n    accuracy = correct / total\n\n    return avg_loss, accuracy",
    "gaps": [
     "eval",
     "no_grad",
     "softmax",
     "argmax"
    ]
   },
   {
    "t": "Choose the loss and optimizer",
    "why": "More than two classes: CrossEntropyLoss.",
    "code": "num_epochs = 20\nlearning_rate = 0.001\n\ncriterion = nn.CrossEntropyLoss()\n# Define optimizer\noptimizer = AdamW(model.parameters(), learning_rate)",
    "gaps": [
     "num_epochs",
     "CrossEntropyLoss",
     "AdamW",
     "parameters"
    ]
   },
   {
    "t": "Run the training",
    "why": "Each epoch trains once, then validates once.",
    "code": "# Run Training\ntrain_losses = []\nval_losses = []\nval_accuracies = []\n\nprint('Starting Training...')\nfor epoch in range(num_epochs):\n    # Train one epoch\n    train_loss = train_one_epoch(model, optimizer, criterion, train_loader, device)\n\n    # Validate\n    val_loss, val_accuracy = validate(model, criterion, test_loader, device)\n\n    train_losses.append(train_loss)\n    val_losses.append(val_loss)\n    val_accuracies.append(val_accuracy)",
    "gaps": [
     "range",
     "train_one_epoch",
     "validate",
     "append"
    ]
   },
   {
    "t": "Load a saved model",
    "why": "Build the same network first, then load its weights.",
    "code": "# Recreate the model architecture\nmodel = NN4Layer(input_dim, hidden_dim, output_dim)\n# Load saved parameters\nmodel.load_state_dict(torch.load(\"weather_nn4layer.pth\"))\n# Set model to evaluation mode\nmodel.eval()",
    "gaps": [
     "load_state_dict",
     "load",
     "eval"
    ]
   }
  ],
  "ch": [
   {
    "task": "Train for **50 epochs** with a learning rate of **0.01**.",
    "code": "num_epochs = 20\nlearning_rate = 0.001",
    "sol": "num_epochs = 50\nlearning_rate = 0.01",
    "must": [
     "num_epochs=50\\b",
     "learning_rate=0?\\.01\\b"
    ],
    "why": "These are hyperparameters: you choose them before training."
   },
   {
    "task": "CrossEntropyLoss raises an error about the label type. Fix the label line.",
    "code": "y_train = torch.tensor(y_train.values, dtype=torch.float32)",
    "sol": "y_train = torch.tensor(y_train.values, dtype=torch.long)",
    "must": [
     "dtype=torch\\.(long|int64)\\)"
    ],
    "why": "Class numbers must be integers (long)."
   },
   {
    "task": "Add **dropout** of 0.3 after the first hidden layer. The layer is created for you; use it in `forward`.",
    "code": "self.dropout = nn.Dropout(0.3)\n\ndef forward(self, x):\n    a1 = self.relu(self.layer1(x))\n    a2 = self.relu(self.layer2(a1))\n    return self.layer4(a2)",
    "sol": "self.dropout = nn.Dropout(0.3)\n\ndef forward(self, x):\n    a1 = self.relu(self.layer1(x))\n    a1 = self.dropout(a1)\n    a2 = self.relu(self.layer2(a1))\n    return self.layer4(a2)",
    "must": [
     "=nn\\.Dropout\\(0?\\.3\\)",
     "(self\\.dropout\\(a1\\)|self\\.dropout\\(self\\.relu\\(self\\.layer1\\(x\\)\\)\\))"
    ],
    "why": "Dropout switches off random neurons while training, which reduces overfitting."
   }
  ]
 },
 {
  "id": "img",
  "day": 4,
  "title": "Images with PyTorch: MNIST",
  "colab": "https://colab.research.google.com/github/KAUST-Academy/2026_Introduction_To_AI/blob/main/Labs/Day_4/Day4_Lab1_Images_with_PyTorch.ipynb",
  "ex": [
   {
    "t": "Load the images",
    "why": "train=False gives the separate test images.",
    "code": "# Training dataset\ntrain_dataset = MNIST(\n    root='./datasets',     # Dataset storage path\n    train=True,            # Use training data\n    transform=to_tensor,   # Convert images to tensors\n    download=True          # Download if not available\n)\n\n# Testing dataset\ntest_dataset = MNIST(\n    root='./datasets',     # Dataset storage path\n    train=False,           # Use test data\n    transform=to_tensor,   # Convert images to tensors\n    download=True          # Download if not available\n)",
    "gaps": [
     "MNIST",
     "train",
     "transform",
     "download"
    ]
   },
   {
    "t": "Make the data loaders",
    "why": "Batches of 32 images.",
    "code": "train_loader = DataLoader(\n    train_dataset,\n    batch_size=32,\n    shuffle=True,\n    num_workers=2\n)\ntest_loader = DataLoader(\n    test_dataset,\n    batch_size=32,\n    shuffle=False,\n    num_workers=2\n)",
    "gaps": [
     "DataLoader",
     "batch_size",
     "shuffle"
    ]
   },
   {
    "t": "Build the network",
    "why": "784 inputs, 10 outputs, one for each digit.",
    "code": "class NN3Layer(nn.Module):\n\n    def __init__(self, input_dim, hidden_dim, output_dim):\n        super(NN3Layer, self).__init__()\n\n        # First linear layer: input features -> hidden layer\n        self.layer1 = nn.Linear(input_dim, hidden_dim)\n\n        # Second linear layer: hidden layer -> hidden layer\n        self.layer2 = nn.Linear(hidden_dim, hidden_dim)\n\n        # Output layer: hidden layer -> number of classes (logits)\n        self.layer3 = nn.Linear(hidden_dim, output_dim)\n\n        self.relu = nn.ReLU()\n\n    # Defines how input data flows through the network\n    def forward(self, x):\n        # First hidden layer\n        z1 = self.layer1(x)\n        a1 = self.relu(z1)\n\n        # Second hidden layer\n        z2 = self.layer2(a1)\n        a2 = self.relu(z2)\n\n        # Output layer (raw scores / logits)\n        output = self.layer3(a2) # there is something missing here, remember? :)\n\n        return output",
    "gaps": [
     "Module",
     "Linear",
     "ReLU",
     "forward"
    ]
   },
   {
    "t": "Write the training loop",
    "why": "Each image is flattened from 28×28 to 784 numbers.",
    "code": "def train_one_epoch(model, optimizer, criterion, train_loader, device):\n    # Set the model to training mode\n    model.train()\n\n    running_loss = 0.0\n\n    for X_batch, y_batch in train_loader:\n        # Move batch to the selected device\n        X_batch = X_batch.view(X_batch.size(0), -1).to(device)\n        y_batch = y_batch.to(device)\n\n        # Forward pass\n        outputs = model(X_batch) # shape: (batch_size, 10)\n        loss = criterion(outputs, y_batch)\n\n        # Backward pass & optimization\n        optimizer.zero_grad()   # Clear previous gradients\n        loss.backward()         # Compute gradients\n        optimizer.step()        # Update model parameters\n\n        running_loss += loss.item()\n\n    # Average loss over all batches\n    avg_loss = running_loss / len(train_loader)\n\n    return avg_loss",
    "gaps": [
     "view",
     "criterion",
     "zero_grad",
     "backward",
     "step"
    ]
   },
   {
    "t": "Write the validation loop",
    "why": "argmax gives the predicted digit.",
    "code": "def validate(model, criterion, test_loader, device):\n    # Set the model to evaluation mode\n    model.eval()\n\n    running_loss = 0.0\n    correct = 0\n    total = 0\n\n    with torch.no_grad():\n        for X_batch, y_batch in test_loader:\n            # Move data to device\n            X_batch = X_batch.view(X_batch.size(0), -1).to(device)\n            y_batch = y_batch.to(device)\n\n            # Forward pass\n            outputs = model(X_batch)  # shape: (batch_size, 10)\n            loss = criterion(outputs, y_batch)\n            running_loss += loss.item()\n\n            # Apply Softmax to get probabilities\n            probabilities = F.softmax(outputs, dim=1)\n\n            # Multiclass predictions\n            predicted = torch.argmax(probabilities, dim=1)\n\n            # Accuracy calculation\n            correct += (predicted == y_batch).sum().item()\n            total += y_batch.size(0)\n\n    avg_loss = running_loss / len(test_loader)\n    accuracy = correct / total\n\n    return avg_loss, accuracy",
    "gaps": [
     "eval",
     "no_grad",
     "argmax",
     "item"
    ]
   },
   {
    "t": "Predict one batch",
    "why": "Bring the results back to the CPU before plotting.",
    "code": "# Set model to evaluation mode\nmodel.eval()\n# Get one batch from the test DataLoader\nimages, labels = next(iter(test_loader))\n# Move images to device\nimages = images.to(device)\nlabels = labels.to(device)\n\nwith torch.no_grad():\n    # Flatten images before passing to the model\n    outputs = model(images.view(images.size(0), -1))\n    predictions = torch.argmax(outputs, dim=1)\n\n# Move tensors back to CPU for plotting\nimages = images.cpu()\nlabels = labels.cpu()\npredictions = predictions.cpu()",
    "gaps": [
     "eval",
     "no_grad",
     "view",
     "argmax",
     "cpu"
    ]
   }
  ],
  "ch": [
   {
    "task": "Use a batch size of **64** for the training loader.",
    "code": "train_loader = DataLoader(\n    train_dataset,\n    batch_size=32,\n    shuffle=True\n)",
    "sol": "train_loader = DataLoader(\n    train_dataset,\n    batch_size=64,\n    shuffle=True\n)",
    "must": [
     "batch_size=64\\b",
     "shuffle=True"
    ],
    "why": "Larger batches give fewer, smoother updates in each epoch."
   },
   {
    "task": "The linear layer needs flat images. Fix the forward call so a batch of shape (32, 1, 28, 28) becomes **(32, 784)**.",
    "code": "outputs = model(images)",
    "sol": "outputs = model(images.view(images.size(0), -1))",
    "must": [
     "model\\((images\\.(view|reshape)\\((images\\.(size\\(0\\)|shape\\[0\\])|-1|32),(-1|784|28\\*28)\\)|images\\.flatten\\((start_dim=)?1\\)|torch\\.flatten\\(images,(start_dim=)?1\\))\\)"
    ],
    "why": "Keep the batch size and flatten everything else."
   }
  ]
 },
 {
  "id": "uns",
  "day": 4,
  "title": "PCA, t-SNE, K-Means and autoencoders",
  "colab": "https://colab.research.google.com/github/KAUST-Academy/2026_Introduction_To_AI/blob/main/Labs/Day_4/Day4_Lab2_UnsupervisedLearning.ipynb",
  "ex": [
   {
    "t": "Find how much variance PCA keeps",
    "why": "cumsum adds up the share of each component.",
    "code": "# We use n_components = total features (784) to analyze the importance of every component.\n# In reality, if we wanted to actually compress the data to a smaller size, we would pick a smaller number (e.g., 50).\npca_full = PCA(n_components=28*28)  \npca_full.fit(X)\n\n# Calculate cumulative variance\ncumulative_variance = np.cumsum(pca_full.explained_variance_ratio_)",
    "gaps": [
     "PCA",
     "fit",
     "cumsum",
     "explained_variance_ratio_"
    ]
   },
   {
    "t": "Reduce to two dimensions",
    "why": "Two components are enough for a plot.",
    "code": "pca = PCA(n_components=2)\nX_pca = pca.fit_transform(X)",
    "gaps": [
     "PCA",
     "n_components",
     "fit_transform"
    ]
   },
   {
    "t": "Apply t-SNE",
    "why": "t-SNE is for pictures, not for compression.",
    "code": "# Apply t-SNE \n\ntsne = TSNE(\n  n_components=2,\n  random_state=42,\n)\nX_tsne = tsne.fit_transform(X)",
    "gaps": [
     "TSNE",
     "n_components",
     "fit_transform"
    ]
   },
   {
    "t": "Use the elbow method",
    "why": "inertia_ is the WCSS. Choose k where the curve bends.",
    "code": "# Let's first demonstrate the Elbow Method\nwcss = []  # Within-Cluster Sum of Squares\nk_range = range(2, 16)\n\nfor k in k_range:\n  kmeans = KMeans(n_clusters=k, random_state=42, n_init=10)\n  kmeans.fit(X_tsne)  # Using t-SNE reduced data\n  wcss.append(kmeans.inertia_)",
    "gaps": [
     "KMeans",
     "n_clusters",
     "fit",
     "inertia_"
    ]
   },
   {
    "t": "Run K-Means",
    "why": "fit_predict returns the cluster number of each point.",
    "code": "K = 10  # Apply K-Means with k=10\nn_init = 10 # Repeat the clustering process 10 times \n\nkmeans = KMeans(n_clusters=K, random_state=42, n_init=n_init)\n\npca_clusters = kmeans.fit_predict(X_pca)  # Using PCA reduced data\ntsne_clusters = kmeans.fit_predict(X_tsne)  # Using t-SNE reduced data",
    "gaps": [
     "KMeans",
     "n_clusters",
     "n_init",
     "fit_predict"
    ]
   },
   {
    "t": "Build an autoencoder",
    "why": "Encoder, small bottleneck, decoder back to 784.",
    "code": "class Autoencoder(nn.Module):\n\n  def __init__(self, latent_dim=32):\n    super(Autoencoder, self).__init__()\n\n    self.encoder = nn.Sequential(\n      nn.Linear(784, 256),\n      nn.ReLU(),\n      nn.Linear(256, 64),\n      nn.ReLU(),\n      nn.Linear(64, latent_dim),\n      nn.ReLU()\n    )\n\n    self.decoder = nn.Sequential(\n      nn.Linear(latent_dim, 64),\n      nn.ReLU(),\n      nn.Linear(64, 256),\n      nn.ReLU(),\n      nn.Linear(256, 784),\n      nn.Sigmoid()  # Output between 0-1 (like pixel values)\n    )",
    "gaps": [
     "Module",
     "Sequential",
     "latent_dim",
     "decoder",
     "Sigmoid"
    ]
   },
   {
    "t": "Train without labels",
    "why": "The input is also the target.",
    "code": "# Training loop\ntrain_losses = []\n\nfor epoch in range(NUM_EPOCHS):\n  model.train()\n  epoch_loss = 0.0\n\n  for X_batch, _ in train_loader:  # We don't need y labels!\n    X_batch = X_batch.to(device)\n\n    # Forward pass (forward function)\n    X_hat = model(X_batch)\n\n    # Compute loss (compare original vs reconstruction)\n    loss = criterion(X_hat, X_batch)\n\n    # Backward pass\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\n\n    epoch_loss += loss.item()\n\n  avg_loss = epoch_loss / len(train_loader)\n  train_losses.append(avg_loss)",
    "gaps": [
     "train",
     "criterion",
     "zero_grad",
     "backward",
     "step"
    ]
   }
  ],
  "ch": [
   {
    "task": "Keep enough components for **95%** of the variance, without choosing the number yourself.",
    "code": "pca = PCA(n_components=2)\nX_pca = pca.fit_transform(X)",
    "sol": "pca = PCA(n_components=0.95)\nX_pca = pca.fit_transform(X)",
    "must": [
     "PCA\\((n_components=)?0?\\.95\\)"
    ],
    "why": "A number between 0 and 1 tells PCA the share of variance to keep."
   },
   {
    "task": "Make the bottleneck smaller: **16** numbers for each image.",
    "code": "LATENT_DIM = 32\nmodel = Autoencoder(latent_dim=LATENT_DIM)",
    "sol": "LATENT_DIM = 16\nmodel = Autoencoder(latent_dim=LATENT_DIM)",
    "must": [
     "(LATENT_DIM=16\\b|latent_dim=16\\))"
    ],
    "why": "A smaller bottleneck compresses more, and the pictures lose more detail."
   },
   {
    "task": "The autoencoder is compared with the labels by mistake. Fix the loss line.",
    "code": "for X_batch, y_batch in train_loader:\n    X_hat = model(X_batch)\n    loss = criterion(X_hat, y_batch)",
    "sol": "for X_batch, y_batch in train_loader:\n    X_hat = model(X_batch)\n    loss = criterion(X_hat, X_batch)",
    "must": [
     "criterion\\(X_hat,X_batch\\)"
    ],
    "why": "An autoencoder learns to rebuild its own input."
   }
  ]
 },
 {
  "id": "xpoke",
  "day": 1,
  "title": "Pokémon cards: normal or legendary",
  "exr": 1,
  "sol": "https://colab.research.google.com/github/KAUST-Academy/2026_Introduction_To_AI/blob/main/Exercises/day_1/Day1_ExerciseSolution.ipynb",
  "colab": "https://colab.research.google.com/github/KAUST-Academy/2026_Introduction_To_AI/blob/main/Exercises/day_1/Day1_exercise.ipynb",
  "ex": [
   {
    "t": "Find the missing values",
    "why": "type2 is often empty, because many Pokémon have only one type.",
    "code": "# Missing values\nprint(\"Missing values:\")\nprint(df_pokemon.isnull().sum())",
    "gaps": [
     "isnull",
     "sum"
    ]
   },
   {
    "t": "Drop rows without stats",
    "why": "subset limits the check to the columns you name.",
    "code": "# Define stat columns\nstat_cols = ['hp', 'attack', 'defense', 'sp_attack', 'sp_defense', 'speed']\n\n# Drop rows with missing stat values\ndf_clean = df_pokemon.dropna(subset=stat_cols).copy()",
    "gaps": [
     "stat_cols",
     "dropna",
     "subset",
     "copy"
    ]
   },
   {
    "t": "Fill the missing second type",
    "why": "\"none\" keeps the rows and tells the model there is no second type.",
    "code": "# Fill missing type2\ndf_clean['type2'] = df_clean['type2'].fillna('none')",
    "gaps": [
     "fillna"
    ]
   },
   {
    "t": "Encode the two types",
    "why": "Text becomes integers.",
    "code": "# Encode type columns\nle = LabelEncoder()\ndf_clean['type1'] = le.fit_transform(df_clean['type1'])\ndf_clean['type2'] = le.fit_transform(df_clean['type2'])",
    "gaps": [
     "LabelEncoder",
     "fit_transform"
    ]
   },
   {
    "t": "Create new features",
    "why": "axis=1 adds across the columns of each row. The +1 avoids division by zero.",
    "code": "# Total stats: overall power indicator\ndf_clean['total_stats'] = df_clean[stat_cols].sum(axis=1)\n\n# Attack/defense ratio: offensive vs defensive Pokemon\ndf_clean['attack_defense_ratio'] = df_clean['attack'] / (df_clean['defense'] + 1)",
    "gaps": [
     "sum",
     "axis"
    ]
   },
   {
    "t": "Split with the same class shares",
    "why": "Legendary cards are rare, so stratify keeps some in both parts.",
    "code": "# Define features and target\nfeature_cols = stat_cols + ['total_stats', 'attack_defense_ratio', 'type1', 'type2']\n\nX = df_clean[feature_cols]\ny = df_clean['is_legendary']\n\n# Stratified split\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)",
    "gaps": [
     "train_test_split",
     "test_size",
     "stratify"
    ]
   },
   {
    "t": "Scale: fit on train only",
    "why": "The test set only gets transform.",
    "code": "# Scale features\nscaler = StandardScaler()\nX_train_scaled = scaler.fit_transform(X_train)\nX_test_scaled = scaler.transform(X_test)",
    "gaps": [
     "StandardScaler",
     "fit_transform",
     "transform"
    ]
   },
   {
    "t": "Train a balanced random forest",
    "why": "class_weight='balanced' makes mistakes on the rare class cost more.",
    "code": "model = RandomForestClassifier(n_estimators=100, max_depth=15,\n                               class_weight='balanced', random_state=42)\nmodel.fit(X_train_scaled, y_train)",
    "gaps": [
     "RandomForestClassifier",
     "n_estimators",
     "class_weight",
     "fit"
    ]
   },
   {
    "t": "Evaluate the model",
    "why": "With rare classes, read precision, recall and F1, not only accuracy.",
    "code": "# Predictions and metrics\ny_pred = model.predict(X_test_scaled)\n\nprint(f\"Accuracy: {accuracy_score(y_test, y_pred):.4f}\\n\")\nprint(classification_report(y_test, y_pred, target_names=['Normal', 'Legendary']))",
    "gaps": [
     "predict",
     "classification_report",
     "target_names"
    ]
   }
  ],
  "ch": [
   {
    "task": "The model ignores the rare class. Add the option that gives **balanced class weights**.",
    "code": "model = RandomForestClassifier(n_estimators=100, max_depth=15, random_state=42)\nmodel.fit(X_train_scaled, y_train)",
    "sol": "model = RandomForestClassifier(n_estimators=100, max_depth=15,\n                               class_weight='balanced', random_state=42)\nmodel.fit(X_train_scaled, y_train)",
    "must": [
     "RandomForestClassifier\\([\\s\\S]*class_weight='balanced'",
     "\\.fit\\(X_train_scaled,y_train\\)"
    ],
    "why": "Rare classes get a larger weight, so the model cannot ignore them."
   },
   {
    "task": "Create a feature `special_total`: the sum of `sp_attack` and `sp_defense`.",
    "code": "df_clean['total_stats'] = df_clean[stat_cols].sum(axis=1)",
    "sol": "df_clean['total_stats'] = df_clean[stat_cols].sum(axis=1)\ndf_clean['special_total'] = df_clean['sp_attack'] + df_clean['sp_defense']",
    "must": [
     "df_clean\\['special_total'\\]=(df_clean\\['sp_attack'\\]\\+df_clean\\['sp_defense'\\]|df_clean\\['sp_defense'\\]\\+df_clean\\['sp_attack'\\]|df_clean\\[\\['sp_attack','sp_defense'\\]\\]\\.sum\\(axis=1\\))"
    ],
    "why": "A useful new feature combines columns that mean something together."
   }
  ]
 },
 {
  "id": "xmush",
  "day": 2,
  "title": "Mushrooms: multi-class steps",
  "exr": 1,
  "sol": "https://colab.research.google.com/github/KAUST-Academy/2026_Introduction_To_AI/blob/main/Exercises/day_2/Exercise_Multi_ClassClassification_Solution.ipynb",
  "colab": "https://colab.research.google.com/github/KAUST-Academy/2026_Introduction_To_AI/blob/main/Exercises/day_2/Exercise_Multi_ClassClassification_ToDo.ipynb",
  "ex": [
   {
    "t": "Remove duplicate rows",
    "why": "inplace=True changes df itself.",
    "code": "print(\"Checking for duplicate rows...\")\nduplicate_rows = df.duplicated().sum()\nif duplicate_rows > 0:\n    print(f\"Found {duplicate_rows} duplicate rows. Removing them...\")\n    df.drop_duplicates(inplace=True)\n    print(\"Duplicate rows removed.\")\nelse:\n    print(\"No duplicate rows found.\")",
    "gaps": [
     "duplicated",
     "sum",
     "drop_duplicates"
    ]
   },
   {
    "t": "Encode the target and the features",
    "why": "Label encoding for y. One-hot for X, because the categories have no order.",
    "code": "X = df.drop('class', axis=1)\ny = df['class']\n\nlabel_encoder = LabelEncoder()\ny_encoded = label_encoder.fit_transform(y)\n\nonehot_encoder = OneHotEncoder(handle_unknown='ignore', sparse_output=False)\nX_encoded = pd.DataFrame(onehot_encoder.fit_transform(X), columns=onehot_encoder.get_feature_names_out(X.columns))",
    "gaps": [
     "LabelEncoder",
     "OneHotEncoder",
     "drop",
     "DataFrame"
    ]
   },
   {
    "t": "Split 70% and 30%",
    "why": "random_state gives the same split every time.",
    "code": "X_train, X_test, y_train, y_test = train_test_split(X_encoded, y_encoded, test_size=0.3, random_state=42)",
    "gaps": [
     "train_test_split",
     "test_size",
     "random_state"
    ]
   },
   {
    "t": "Write softmax and cross-entropy",
    "why": "clip avoids log(0). keepdims keeps the shape for the division.",
    "code": "def softmax(z):\n    \"\"\"Compute softmax values for each set of scores in z.\"\"\"\n    e_z = np.exp(z - np.max(z, axis=-1, keepdims=True))\n    return e_z / np.sum(e_z, axis=-1, keepdims=True)\n\ndef categorical_cross_entropy(y_true, y_pred):\n    \"\"\"Compute categorical cross-entropy loss.\"\"\"\n    epsilon = 1e-10\n    y_pred = np.clip(y_pred, epsilon, 1. - epsilon)\n    loss = -np.sum(y_true * np.log(y_pred), axis=-1)\n    return np.mean(loss)\n\ndef one_hot_encode(labels, num_classes):\n    \"\"\"Convert integer labels to one-hot encoded format.\"\"\"\n    one_hot = np.zeros((len(labels), num_classes))\n    one_hot[np.arange(len(labels)), labels] = 1\n    return one_hot",
    "gaps": [
     "exp",
     "max",
     "clip",
     "log",
     "zeros"
    ]
   },
   {
    "t": "Define the models and the folds",
    "why": "SVC needs probability=True before you can call predict_proba.",
    "code": "num_classes = len(np.unique(y_encoded))\n\n# 1. Initialize the machine learning models\nmodels = {\n    'Logistic Regression': LogisticRegression(solver='liblinear', max_iter=200, random_state=42),\n    'Decision Tree': DecisionTreeClassifier(random_state=42),\n    'Random Forest': RandomForestClassifier(n_estimators=100, random_state=42),\n    'SVM': SVC(probability=True, random_state=42)\n}\n\nkf = KFold(n_splits=5, shuffle=True, random_state=42)",
    "gaps": [
     "unique",
     "LogisticRegression",
     "DecisionTreeClassifier",
     "RandomForestClassifier",
     "probability",
     "KFold"
    ]
   },
   {
    "t": "Cross-validate each model",
    "why": "The loss is measured on the fold the model did not see.",
    "code": "for model_name, model in models.items():\n    fold_losses = [] # List to store loss from each fold\n\n    for fold, (train_index, val_index) in enumerate(kf.split(X_train)):\n        # Split X_train and y_train into training and validation sets for the current fold\n        X_train_fold, X_val_fold = X_train.iloc[train_index], X_train.iloc[val_index]\n        y_train_fold, y_val_fold = y_train[train_index], y_train[val_index]\n\n        # Train the current model\n        model.fit(X_train_fold, y_train_fold)\n\n        # Generate predictions (probabilities) on the validation set\n        y_pred_proba = model.predict_proba(X_val_fold)\n\n        # Convert y_val_fold (true labels) into a one-hot encoded format\n        y_val_one_hot = one_hot_encode(y_val_fold, num_classes)\n\n        # Calculate categorical cross-entropy loss for the current fold\n        loss = categorical_cross_entropy(y_val_one_hot, y_pred_proba)\n        fold_losses.append(loss)\n\n    # Calculate the average loss for the model\n    avg_loss = np.mean(fold_losses)\n    model_losses[model_name] = avg_loss\n\n    # Print the average cross-validation loss for the current model",
    "gaps": [
     "split",
     "iloc",
     "fit",
     "predict_proba",
     "append"
    ]
   },
   {
    "t": "Measure on the test set",
    "why": "average='weighted' gives large classes more weight than 'macro'.",
    "code": "y_pred = model.predict(X_test)\n\n# Calculate evaluation metrics\naccuracy = accuracy_score(y_test, y_pred)\nprecision = precision_score(y_test, y_pred, average='weighted', zero_division=0)\nrecall = recall_score(y_test, y_pred, average='weighted', zero_division=0)\nf1 = f1_score(y_test, y_pred, average='weighted', zero_division=0)\n\n# Store metrics\nmodel_performance[model_name] = {\n    'Accuracy': accuracy,\n    'Precision': precision,\n    'Recall': recall,\n    'F1-Score': f1\n}",
    "gaps": [
     "predict",
     "accuracy_score",
     "precision_score",
     "recall_score",
     "f1_score",
     "average"
    ]
   }
  ],
  "ch": [
   {
    "task": "You need probabilities from the SVM, but `predict_proba` fails. Fix the model line.",
    "code": "model = SVC(random_state=42)\nmodel.fit(X_train, y_train)\ny_pred_proba = model.predict_proba(X_test)",
    "sol": "model = SVC(probability=True, random_state=42)\nmodel.fit(X_train, y_train)\ny_pred_proba = model.predict_proba(X_test)",
    "must": [
     "SVC\\([^)]*probability=True",
     "\\.predict_proba\\(X_test\\)"
    ],
    "why": "SVC calculates probabilities only when you ask for them."
   },
   {
    "task": "The features have **no order**, but they are label encoded. Use one-hot encoding with a normal (not sparse) result.",
    "code": "encoder = LabelEncoder()\nX_encoded = X.apply(encoder.fit_transform)",
    "sol": "encoder = OneHotEncoder(handle_unknown='ignore', sparse_output=False)\nX_encoded = encoder.fit_transform(X)",
    "must": [
     "OneHotEncoder\\([^)]*sparse_output=False",
     "\\.fit_transform\\(X\\)"
    ],
    "not": [
     "LabelEncoder"
    ],
    "why": "Label encoding would tell the model that one colour is \"bigger\" than another."
   }
  ]
 },
 {
  "id": "xdiam",
  "day": 3,
  "title": "Diamond prices: regression in PyTorch",
  "exr": 1,
  "sol": "https://colab.research.google.com/github/KAUST-Academy/2026_Introduction_To_AI/blob/main/Exercises/day_3/Day3_ExerciseSolution.ipynb",
  "colab": "https://colab.research.google.com/github/KAUST-Academy/2026_Introduction_To_AI/blob/main/Exercises/day_3/Day3_exercise.ipynb",
  "ex": [
   {
    "t": "Encode the text columns",
    "why": "cut, color and clarity are text.",
    "code": "categorical_cols = df.select_dtypes(include=[\"object\"]).columns\n\nfor col in categorical_cols:\n    le = LabelEncoder()\n    df[col] = le.fit_transform(df[col])",
    "gaps": [
     "select_dtypes",
     "LabelEncoder",
     "fit_transform"
    ]
   },
   {
    "t": "Scale the features, not the price",
    "why": "drop(\"price\") keeps the target in dollars.",
    "code": "numerical_cols =  df.select_dtypes(include=[\"number\"]).columns.drop(\"price\")\n\nscaler = StandardScaler()\n\ndf[numerical_cols] = scaler.fit_transform(df[numerical_cols])",
    "gaps": [
     "select_dtypes",
     "drop",
     "StandardScaler",
     "fit_transform"
    ]
   },
   {
    "t": "Split and make tensors",
    "why": "In regression the target is float32 too, not long.",
    "code": "X = df.drop(\"price\",axis=1)\ny = df['price']\n\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)\n\nX_train = torch.tensor(X_train.values, dtype=torch.float32)\nX_test  = torch.tensor(X_test.values, dtype=torch.float32)\ny_train = torch.tensor(y_train.values, dtype=torch.float32)\ny_test  = torch.tensor(y_test.values, dtype=torch.float32)",
    "gaps": [
     "drop",
     "train_test_split",
     "tensor",
     "float32"
    ]
   },
   {
    "t": "Make datasets and loaders",
    "why": "Shuffle only the training data.",
    "code": "# Create TensorDatasets for training and testing\ntrain_dataset = TensorDataset(X_train, y_train)\ntest_dataset = TensorDataset(X_test, y_test)\n\n# Create Dataloaders to train and test data in batches\ntrain_loader = DataLoader(train_dataset, batch_size=32, shuffle=True)\ntest_loader = DataLoader(test_dataset, batch_size=32, shuffle=False)",
    "gaps": [
     "TensorDataset",
     "DataLoader",
     "batch_size",
     "shuffle"
    ]
   },
   {
    "t": "Build the regression network",
    "why": "One output and no softmax: the price can be any number.",
    "code": "class NN3Layer(nn.Module):\n  def __init__(self, input_dim, hidden_dim):\n    super(NN3Layer, self).__init__()\n\n    # First linear layer: input features -> hidden layer\n    self.layer1 = nn.Linear(input_dim, hidden_dim)\n\n    # Second linear layer: hidden layer -> hidden layer\n    self.layer2 = nn.Linear(hidden_dim, hidden_dim)\n\n    # Output layer: hidden layer -> single continuous value\n    self.layer3 = nn.Linear(hidden_dim, 1)\n\n    self.relu = nn.ReLU()\n\n  # Defines how input data flows through the network\n  def forward(self, x):\n    # First hidden layer\n    a1 = self.relu(self.layer1(x))\n\n    # Second hidden layer\n    a2 = self.relu(self.layer2(a1))\n\n    # Output layer (regression output)\n    output = self.layer3(a2)\n\n    return output",
    "gaps": [
     "Module",
     "Linear",
     "hidden_dim",
     "ReLU",
     "forward"
    ]
   },
   {
    "t": "Write the training loop",
    "why": "view(-1, 1) gives the target the same shape as the output.",
    "code": "def train_one_epoch(model, optimizer, criterion, train_loader, device):\n  # Set the model to training mode\n  model.train()\n\n  running_loss = 0.0\n\n  for X_batch, y_batch in train_loader:\n    # Move batch to the selected device\n    X_batch = X_batch.to(device)              # shape: (batch_size, num_features)\n    y_batch = y_batch.view(-1, 1).to(device) # shape: (batch_size, 1)\n\n    # Forward pass (continuous output)\n    outputs = model(X_batch)                  # shape: (batch_size, 1)\n    loss = criterion(outputs, y_batch)\n\n    # Backward pass & optimization\n    optimizer.zero_grad()   # Clear previous gradients\n    loss.backward()         # Compute gradients\n    optimizer.step()        # Update model parameters\n\n    running_loss += loss.item()\n\n  # Average loss over all batches\n  avg_loss = running_loss / len(train_loader)\n\n  return avg_loss",
    "gaps": [
     "train",
     "view",
     "criterion",
     "zero_grad",
     "backward",
     "step"
    ]
   },
   {
    "t": "Write the validation loop",
    "why": "No accuracy here: regression is measured by its error.",
    "code": "def validate(model, criterion, test_loader, device):\n  # Set the model to evaluation mode\n  model.eval()\n\n  running_loss = 0.0\n\n  with torch.no_grad():\n    for X_batch, y_batch in test_loader:\n      # Move data to device\n      X_batch = X_batch.to(device)               # shape: (batch_size, num_features)\n      y_batch = y_batch.view(-1, 1).to(device)  # shape: (batch_size, 1)\n\n      # Forward pass (continuous output)\n      outputs = model(X_batch)                   # shape: (batch_size, 1)\n      loss = criterion(outputs, y_batch)\n\n      running_loss += loss.item()\n\n  # Average loss over all batches\n  avg_loss = running_loss / len(test_loader)\n\n  return avg_loss",
    "gaps": [
     "eval",
     "no_grad",
     "view",
     "item"
    ]
   },
   {
    "t": "Choose the loss and optimizer",
    "why": "Regression uses mean squared error.",
    "code": "# Define criterion (loss function)\ncriterion = nn.MSELoss()\n# Define optimizer\noptimizer = AdamW(model.parameters(), learning_rate)",
    "gaps": [
     "MSELoss",
     "AdamW",
     "parameters"
    ]
   },
   {
    "t": "Calculate MAE, RMSE and R²",
    "why": "Bring the predictions back to the CPU before NumPy.",
    "code": "model.eval()\nwith torch.no_grad():\n  predictions = model(X_test.to(device)).cpu().numpy()\n\nmae = mean_absolute_error(y_test.numpy(), predictions)\nmse = mean_squared_error(y_test.numpy(), predictions)\nrmse = np.sqrt(mse)\nr2 = r2_score(y_test.numpy(), predictions)",
    "gaps": [
     "cpu",
     "mean_absolute_error",
     "mean_squared_error",
     "sqrt",
     "r2_score"
    ]
   }
  ],
  "ch": [
   {
    "task": "This network was written for **classification**. Change the output layer and the loss for **regression**.",
    "code": "self.layer3 = nn.Linear(hidden_dim, 4)\ncriterion = nn.CrossEntropyLoss()",
    "sol": "self.layer3 = nn.Linear(hidden_dim, 1)\ncriterion = nn.MSELoss()",
    "must": [
     "nn\\.Linear\\(hidden_dim,1\\)",
     "nn\\.MSELoss\\(\\)"
    ],
    "why": "Regression predicts one number and compares it with MSE."
   },
   {
    "task": "The output has shape (32, 1) and the target has shape (32,). Fix the target line so the shapes **match**.",
    "code": "y_batch = y_batch.to(device)\nloss = criterion(model(X_batch), y_batch)",
    "sol": "y_batch = y_batch.view(-1, 1).to(device)\nloss = criterion(model(X_batch), y_batch)",
    "must": [
     "y_batch(\\.to\\(device\\))?\\.(view|reshape)\\(-1,1\\)|y_batch(\\.to\\(device\\))?\\.unsqueeze\\((1|-1|dim=1)\\)"
    ],
    "why": "With different shapes, PyTorch compares every output with every target, and the loss is wrong."
   }
  ]
 },
 {
  "id": "xcifar",
  "day": 4,
  "title": "CIFAR-10 images: five-layer network",
  "exr": 1,
  "sol": "https://colab.research.google.com/github/KAUST-Academy/2026_Introduction_To_AI/blob/main/Exercises/day_4/Day4_ExerciseSolution.ipynb",
  "colab": "https://colab.research.google.com/github/KAUST-Academy/2026_Introduction_To_AI/blob/main/Exercises/day_4/Day4_exercise.ipynb",
  "ex": [
   {
    "t": "Load the colour images",
    "why": "Each image has 3 channels: 3 × 32 × 32.",
    "code": "# Training dataset\ntrain_dataset = CIFAR10(root='./datasets', train=True, transform=to_tensor, download=True)\n# Testing dataset\ntest_dataset = CIFAR10(root='./datasets', train=False, transform=to_tensor, download=True)",
    "gaps": [
     "CIFAR10",
     "train",
     "transform",
     "download"
    ]
   },
   {
    "t": "Make the data loaders",
    "why": "Batches of 32, shuffled for training only.",
    "code": "train_loader = DataLoader( train_dataset, batch_size=32, shuffle=True, num_workers=2)\ntest_loader = DataLoader( test_dataset, batch_size=32, shuffle=False, num_workers=2)",
    "gaps": [
     "DataLoader",
     "batch_size",
     "shuffle"
    ]
   },
   {
    "t": "Build five layers",
    "why": "Each layer starts with the size where the last one ended.",
    "code": "class NN5Layer(nn.Module):\n\n    def __init__(self, input_dim, hidden_dim, output_dim):\n        super(NN5Layer, self).__init__()\n\n        self.layer1 = nn.Linear(input_dim, hidden_dim)\n\n        self.layer2 = nn.Linear(hidden_dim, hidden_dim)\n\n        self.layer3 = nn.Linear(hidden_dim, hidden_dim)\n\n        self.layer4 = nn.Linear(hidden_dim, hidden_dim)\n\n        self.layer5 = nn.Linear(hidden_dim, output_dim)\n\n        # activation function for non-linearity\n        self.relu = nn.ReLU()\n\n    # Defines how input data flows through the network\n    def forward(self, x):\n        # Layer 1\n        z1 = self.layer1(x)\n        a1 = self.relu(z1)\n\n        # Layer 2\n        z2 = self.layer2(a1)\n        a2 = self.relu(z2)\n\n        # Layer 3\n        z3 = self.layer3(a2)\n        a3 = self.relu(z3)\n\n        # Layer 4\n        z4 = self.layer4(a3)\n        a4 = self.relu(z4)\n\n        # Output layer\n        z5 = self.layer5(a4)\n\n        return z5",
    "gaps": [
     "Module",
     "Linear",
     "input_dim",
     "output_dim",
     "ReLU"
    ]
   },
   {
    "t": "Write the training loop",
    "why": "Flatten each image, then the usual five actions.",
    "code": "def train_one_epoch(model, optimizer, criterion, train_loader, device):\n    # Set the model to training mode\n    model.train()\n\n    running_loss = 0.0\n\n    for X_batch, y_batch in train_loader:\n        # Move batch to the selected device\n        X_batch = X_batch.view(X_batch.size(0), -1).to(device)\n        y_batch = y_batch.to(device)\n\n        # Forward pass\n        outputs = model(X_batch) # shape: (batch_size, 10)\n        loss = criterion(outputs, y_batch)\n\n        # Backward pass & optimization\n        optimizer.zero_grad()   # Clear previous gradients\n        loss.backward()         # Compute gradients\n        optimizer.step()        # Update model parameters\n\n        running_loss += loss.item()\n\n    # Average loss over all batches\n    avg_loss = running_loss / len(train_loader)\n\n    return avg_loss",
    "gaps": [
     "view",
     "criterion",
     "zero_grad",
     "backward",
     "step"
    ]
   },
   {
    "t": "Write the validation loop",
    "why": "Accuracy = correct ÷ total.",
    "code": "def validate(model, criterion, test_loader, device):\n    # Set the model to evaluation mode\n    model.eval()\n\n    running_loss = 0.0\n    correct = 0\n    total = 0\n\n    with torch.no_grad():\n        for X_batch, y_batch in test_loader:\n            # Move data to device\n            X_batch = X_batch.view(X_batch.size(0), -1).to(device)\n            y_batch = y_batch.to(device)\n\n            # Forward pass\n            outputs = model(X_batch)  # shape: (batch_size, 10)\n            loss = criterion(outputs, y_batch)\n            running_loss += loss.item()\n\n            probabilities = F.softmax(outputs, dim=1)\n\n            predicted = torch.argmax(probabilities, dim=1)\n\n            # Accuracy calculation\n            correct += (predicted == y_batch).sum().item()\n            total += y_batch.size(0)\n\n    avg_loss = running_loss / len(test_loader)\n    accuracy = correct / total\n\n    return avg_loss, accuracy",
    "gaps": [
     "eval",
     "no_grad",
     "softmax",
     "argmax"
    ]
   },
   {
    "t": "Set the sizes and the model",
    "why": "The input is the flat image: 3 × 32 × 32 = 3072.",
    "code": "# Device setup\ndevice = torch.device(\"cuda\" if torch.cuda.is_available() else \"cpu\")\n\n# Model parameters\ninput_dim = 3 * 32 * 32   # CIFAR-10 images flattened (RGB)\n\nhidden_dim = 64          # Design choice\n\noutput_dim = 10           # CIFAR-10 classes\n\nmodel = NN5Layer(input_dim, hidden_dim, output_dim).to(device)",
    "gaps": [
     "is_available",
     "input_dim",
     "hidden_dim",
     "output_dim",
     "to"
    ]
   },
   {
    "t": "Choose the loss and optimizer",
    "why": "Ten classes: CrossEntropyLoss.",
    "code": "num_epochs = 15\nlearning_rate = 0.001\n\ncriterion = nn.CrossEntropyLoss()\noptimizer = AdamW(model.parameters(), learning_rate)",
    "gaps": [
     "num_epochs",
     "learning_rate",
     "CrossEntropyLoss",
     "AdamW"
    ]
   },
   {
    "t": "Run the training",
    "why": "Train once and validate once in each epoch.",
    "code": "# Run Training\ntrain_losses = []\nval_losses = []\nval_accuracies = []\n\nfor epoch in range(num_epochs):\n    # Train one epoch\n    train_loss = train_one_epoch(model, optimizer, criterion, train_loader, device)\n\n    # Validate\n    val_loss, val_accuracy = validate(model, criterion, test_loader, device)\n\n    train_losses.append(train_loss)\n    val_losses.append(val_loss)\n    val_accuracies.append(val_accuracy)",
    "gaps": [
     "range",
     "train_one_epoch",
     "validate",
     "append"
    ]
   }
  ],
  "ch": [
   {
    "task": "This code was written for MNIST (1×28×28). Change the input size for **CIFAR-10**.",
    "code": "input_dim = 28 * 28\noutput_dim = 10",
    "sol": "input_dim = 3 * 32 * 32\noutput_dim = 10",
    "must": [
     "input_dim=(3\\*32\\*32|32\\*32\\*3|3072)\\b",
     "output_dim=10\\b"
    ],
    "why": "Colour images have 3 channels, so there are 3072 numbers for each image."
   },
   {
    "task": "Make the model stronger: **128** hidden neurons and **30** epochs.",
    "code": "hidden_dim = 64\nnum_epochs = 15",
    "sol": "hidden_dim = 128\nnum_epochs = 30",
    "must": [
     "hidden_dim=128\\b",
     "num_epochs=30\\b"
    ],
    "why": "More neurons and epochs can fit better. Watch the validation loss for overfitting."
   }
  ]
 }
];
