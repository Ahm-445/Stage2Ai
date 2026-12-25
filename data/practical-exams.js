window.PRACTICAL_EXAMS = [
 {
  "id": "p1",
  "q": [
   {
    "title": "Classification: campus placement",
    "intro": "Predict whether a student is placed. The target is `status`. The data is loaded in `df`.",
    "colab": "https://colab.research.google.com/github/KAUST-Academy/2026_YASERF_Introduction_to_AI/blob/main/Labs/Day%202/Lab2_BinaryClassification.ipynb",
    "steps": [
     {
      "task": "Map the target to 0 and 1. Drop `salary` and `sl_no`.",
      "keys": [
       "map",
       "drop"
      ],
      "sol": "# First, let's convert the target variable to numeric\n# status: Placed = 1, Not Placed = 0\ndf['status'] = df['status'].map({'Placed': 1, 'Not Placed': 0})\n\n# Drop unnecessary columns\ndf = df.drop(['salary', 'sl_no'], axis=1)\ndf.head()"
     },
     {
      "task": "Check the target for imbalance, and write a comment about it.",
      "keys": [
       "value_counts"
      ],
      "sol": "# 1. Is the target imbalanced?\ndef check_target_imbalance(df, target_column):\n  print(\"Target Distribution:\")\n  print(df[target_column].value_counts(normalize=True))\n  sns.countplot(x=df[target_column])\n  plt.title(\"Target Distribution\")\n  plt.show()\n\ncheck_target_imbalance(df, \"status\")"
     },
     {
      "task": "Check for missing values and duplicates.",
      "keys": [
       "isnull",
       "duplicated"
      ],
      "sol": "# 2. Do we have missing values?\ndef check_missing_values(df):\n  missing_values = df.isnull().sum()\n  print(\"Missing Values per Column:\")\n  print(missing_values[missing_values > 0])\n  if missing_values.any():\n    print(\"\\nHandle Missing Values as needed.\")\n  else:\n    print(\"\\nNo Missing Values Found.\")\n\ncheck_missing_values(df)\n\n# 4. Do we have duplicate samples?\ndef check_duplicates(df):\n  duplicates = df.duplicated().sum()\n  print(f\"Number of Duplicate Samples: {duplicates}\")\n  if duplicates > 0:\n    print(\"Dropping Duplicates...\")\n    df.drop_duplicates(inplace=True)\n    print(\"Duplicates Dropped.\")\n  else:\n    print(\"No Duplicate Samples Found.\")\n\ncheck_duplicates(df)"
     },
     {
      "task": "Encode the categorical columns.",
      "keys": [
       "LabelEncoder",
       "fit_transform"
      ],
      "sol": "# 3. Do we have categorical columns?\ncategorical_cols = df.select_dtypes(include=[\"object\"]).columns\n\nprint(\"Categorical Columns:\", list(categorical_cols))\n\nfrom sklearn.preprocessing import LabelEncoder\n\nlabel_encoders = {}\nfor col in categorical_cols:\n  le = LabelEncoder()\n  df[col] = le.fit_transform(df[col])\n  label_encoders[col] = le\n\ndf"
     },
     {
      "task": "Scale the numerical columns, but not the target.",
      "keys": [
       "StandardScaler",
       "fit_transform"
      ],
      "sol": "from sklearn.preprocessing import StandardScaler\n\nnumerical_cols = df.select_dtypes(include=[\"int64\", \"float64\"]).columns.drop(\"status\")  # DON'T SCALE THE TARGET\n\nscaler = StandardScaler()\ndf[numerical_cols] = scaler.fit_transform(df[numerical_cols])\ndf.head()"
     },
     {
      "task": "Define at least three classifiers.",
      "keys": [
       "Classifier"
      ],
      "sol": "# Import models\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.svm import SVC\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import RandomForestClassifier\nfrom xgboost import XGBClassifier\nfrom catboost import CatBoostClassifier\n\nsklearn_models = {\n  \"K-Nearest Neighbors\": KNeighborsClassifier(\n      n_neighbors=3,  # Number of neighbors to consider\n  ),\n  \"Support Vector Machine\": SVC(\n      kernel='rbf',  # 'linear', 'poly', 'rbf', 'sigmoid'\n      C=0.75  # Regularization parameter\n  ),\n  \"Decision Tree\": DecisionTreeClassifier(\n      max_depth=3  # Maximum depth of tree (prevents overfitting)\n  ),\n  \"Random Forest\": RandomForestClassifier(\n      n_estimators=320,  # Number of trees\n      max_depth=4\n  ),\n  \"XGBoost\": XGBClassifier(\n      verbosity=0,\n      n_estimators=300,  # Number of boosting rounds\n      max_depth=5,\n      learning_rate=0.05 # Step size shrinkage\n  ),\n  \"CatBoost\": CatBoostClassifier(\n      verbose=0,\n      n_estimators=320,\n      max_depth=4\n  )\n}"
     },
     {
      "task": "Train them with 5 stratified folds. Report accuracy, precision, recall and F1.",
      "keys": [
       "StratifiedKFold",
       "fit",
       "predict",
       "f1_score"
      ],
      "sol": "from sklearn.model_selection import StratifiedKFold\nfrom sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score\n\nn_splits = 5 # K=5 Folds\n\n# Stratified 5-Fold Cross-Validation, shuffled\nskf = StratifiedKFold(n_splits=n_splits, shuffle=True, random_state=42)\n\nfor fold_idx, (train_index, test_index) in enumerate(skf.split(X, y)):\n  print(f\"\\nFold {fold_idx + 1}/{n_splits}\")\n\n  # 1. Split data\n  X_train, X_test = X.iloc[train_index], X.iloc[test_index]\n  y_train, y_test = y.iloc[train_index], y.iloc[test_index]\n\n  # 2. Train & Validate sklearn models\n  for model_name, model in sklearn_models.items():\n    print(f\"Training {model_name}...\")\n    model.fit(X_train, y_train) # train\n    y_pred = model.predict(X_test) # validate\n\n    # 3. Save metrics for that model in this fold\n    accuracy = accuracy_score(y_test, y_pred)\n    precision = precision_score(y_test, y_pred, zero_division=0)\n    recall = recall_score(y_test, y_pred, zero_division=0)\n    f1 = f1_score(y_test, y_pred, zero_division=0)\n\n    all_results[model_name]['accuracy'].append(accuracy)\n    all_results[model_name]['precision'].append(precision)\n    all_results[model_name]['recall'].append(recall)\n    all_results[model_name]['f1'].append(f1)"
     },
     {
      "task": "Compare with a majority-class baseline.",
      "keys": [
       "accuracy_score"
      ],
      "sol": "# Calculate the majority class baseline\nmajority_class = y.value_counts().idxmax()\nbaseline_pred = [majority_class] * len(y)\n\n# Evaluate the baseline\nbaseline_accuracy = accuracy_score(y, baseline_pred)\nbaseline_precision = precision_score(y, baseline_pred, average='weighted', zero_division=0)\nbaseline_recall = recall_score(y, baseline_pred, average='weighted', zero_division=0)\nbaseline_f1 = f1_score(y, baseline_pred, average='weighted', zero_division=0)\n\nprint(f\"Baseline Accuracy (majority class): {baseline_accuracy:.4f}\")\nprint(f\"Baseline Precision: {baseline_precision:.4f}\")\nprint(f\"Baseline Recall: {baseline_recall:.4f}\")\nprint(f\"Baseline F1-Score: {baseline_f1:.4f}\")"
     }
    ]
   },
   {
    "title": "Deep learning: weather type (PyTorch)",
    "intro": "Classify the weather into 4 classes. The encoded and scaled table is in `df`; the target is `Weather Type`.",
    "colab": "https://colab.research.google.com/github/KAUST-Academy/2026_YASERF_Introduction_to_AI/blob/main/Labs/Day%203/Lab2_Tabular_With_Pytorch.ipynb",
    "steps": [
     {
      "task": "Split the data and turn it into tensors with the right types.",
      "keys": [
       "train_test_split",
       "torch.tensor",
       "float32",
       "long"
      ],
      "sol": "# split features from targets\nX = df.drop(\"Weather Type\",axis=1)\ny = df['Weather Type']\n\n# Split the dataset into training and testing sets\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)\n\n# transform to tensors\nX_train = torch.tensor(X_train.values, dtype=torch.float32)\nX_test  = torch.tensor(X_test.values, dtype=torch.float32)\ny_train = torch.tensor(y_train.values, dtype=torch.long)\ny_test  = torch.tensor(y_test.values, dtype=torch.long)"
     },
     {
      "task": "Create the datasets and data loaders.",
      "keys": [
       "TensorDataset",
       "DataLoader"
      ],
      "sol": "# Create TensorDatasets for training and testing\ntrain_dataset = TensorDataset(X_train, y_train)\ntest_dataset = TensorDataset(X_test, y_test)\n\n# Create Dataloaders to train and test data in batches\ntrain_loader = DataLoader(train_dataset, batch_size=32, shuffle=True)\ntest_loader = DataLoader(test_dataset, batch_size=32, shuffle=False)\n\n# Print dataset sizes\nprint(\"Train dataset:\", len(train_dataset))\nprint(\"Test dataset:\", len(test_dataset))\n\n# Get the first batch from the training DataLoader\nX_batch, y_batch = next(iter(train_loader))\nprint(f\"Training batch input shape: {X_batch.shape}\")\nprint(f\"Training batch labels shape: {y_batch.shape}\")"
     },
     {
      "task": "Write a network with at least two hidden layers.",
      "keys": [
       "nn.Module",
       "nn.Linear",
       "forward"
      ],
      "sol": "class NN4Layer(nn.Module):\n\n    def __init__(self, input_dim, hidden_dim, output_dim):\n        super(NN4Layer, self).__init__()\n\n        # First linear layer: input features -> hidden layer\n        self.layer1 = nn.Linear(input_dim, hidden_dim)\n\n        # Second linear layer: hidden layer -> hidden layer\n        self.layer2 = nn.Linear(hidden_dim, hidden_dim)\n\n        # Third linear layer: hidden layer -> hidden layer\n        self.layer3 = nn.Linear(hidden_dim, hidden_dim)\n\n        # Output layer: hidden layer -> number of classes (logits)\n        self.layer4 = nn.Linear(hidden_dim, output_dim)\n\n        # ReLU activation for non-linearity\n        self.relu = nn.ReLU()\n\n    # Defines how input data flows through the network\n    def forward(self, x):\n        # First hidden layer\n        a1 = self.relu(self.layer1(x))\n\n        # Second hidden layer\n        a2 = self.relu(self.layer2(a1))\n\n        # Third hidden layer\n        a3 = self.relu(self.layer3(a2))\n\n        # Output layer (raw scores / logits)\n        output = self.layer4(a3)  # we said we'll use softmax, where is it? ¯\\(ツ)/¯\n\n        return output"
     },
     {
      "task": "Write the training function for one epoch.",
      "keys": [
       "zero_grad",
       "backward",
       "step"
      ],
      "sol": "def train_one_epoch(model, optimizer, criterion, train_loader, device):\n    # Set the model to training mode\n    model.train()\n\n    running_loss = 0.0\n\n    for X_batch, y_batch in train_loader:\n        # Move batch to the selected device\n        X_batch = X_batch.to(device)         # shape: (batch_size, num_features)\n        y_batch = y_batch.to(device)         # shape: (batch_size,)\n\n        # Forward pass (outputs are logits)\n        outputs = model(X_batch)             # shape: (batch_size, num_classes)\n        loss = criterion(outputs, y_batch)\n\n        # Backward pass & optimization\n        optimizer.zero_grad()   # Clear previous gradients\n        loss.backward()         # Compute gradients\n        optimizer.step()        # Update model parameters\n\n        running_loss += loss.item()\n\n    # Average loss over all batches\n    avg_loss = running_loss / len(train_loader)\n\n    return avg_loss"
     },
     {
      "task": "Write the validation function.",
      "keys": [
       "eval",
       "no_grad"
      ],
      "sol": "def validate(model, criterion, test_loader, device):\n    # Set the model to evaluation mode\n    model.eval()\n\n    running_loss = 0.0\n    correct = 0\n    total = 0\n\n    with torch.no_grad():\n        for X_batch, y_batch in test_loader:\n            # Move data to device\n            X_batch = X_batch.to(device)     # shape: (batch_size, num_features)\n            y_batch = y_batch.to(device)     # shape: (batch_size,)\n\n            # Forward pass\n            outputs = model(X_batch)         # shape: (batch_size, num_classes)\n            loss = criterion(outputs, y_batch)\n            running_loss += loss.item()\n\n            # Apply Softmax to get probabilities\n            probabilities = F.softmax(outputs, dim=1)\n\n            # Pick the classes with highest probabilities\n            predicted = torch.argmax(probabilities, dim=1)\n\n            # Accuracy calculation\n            correct += (predicted == y_batch).sum().item()\n            total += y_batch.size(0)\n\n    avg_loss = running_loss / len(test_loader)\n    accuracy = correct / total\n\n    return avg_loss, accuracy"
     },
     {
      "task": "Create the model, the loss and the optimizer.",
      "keys": [
       "CrossEntropyLoss",
       "parameters"
      ],
      "sol": "# Device setup\ndevice = torch.device(\"cuda\" if torch.cuda.is_available() else \"cpu\")\n\n# Model parameters\ninput_dim = X_train.shape[1]   # Number of tabular features\nhidden_dim = 14                # Design choice\noutput_dim = 4                 # Weather classes: Rainy, Sunny, Cloudy, Snowy\n\n# Instantiate model\nmodel = NN4Layer(input_dim, hidden_dim, output_dim).to(device)\n\n# Print the model architecture\nprint(\"Model Architecture:\\n\")\nprint(model)\n\n# Calculate the total number of trainable parameters\ntotal_params = sum(p.numel() for p in model.parameters() if p.requires_grad)\nprint(f\"\\nTotal trainable parameters: {total_params}\")\n\nnum_epochs = 20\nlearning_rate = 0.001\n\n# Define criterion (loss function) - using CrossEntropyLoss as model now outputs logits\ncriterion = nn.CrossEntropyLoss()\n# Define optimizer\noptimizer = AdamW(model.parameters(), learning_rate)"
     },
     {
      "task": "Train the model and print the loss and accuracy of each epoch.",
      "keys": [
       "for",
       "range"
      ],
      "sol": "# Run Training\ntrain_losses = []\nval_losses = []\nval_accuracies = []\n\nprint('Starting Training...')\nfor epoch in range(num_epochs):\n    # Train one epoch\n    train_loss = train_one_epoch(model, optimizer, criterion, train_loader, device)\n\n    # Validate\n    val_loss, val_accuracy = validate(model, criterion, test_loader, device)\n\n    train_losses.append(train_loss)\n    val_losses.append(val_loss)\n    val_accuracies.append(val_accuracy)\n\n    print(f'Epoch [{epoch+1}/{num_epochs}], Train Loss: {train_loss:.4f}, Val Loss: {val_loss:.4f}, Val Accuracy: {val_accuracy:.4f}')\n\nprint('Training Complete!')"
     }
    ]
   },
   {
    "title": "Time series: CO2 with ARIMA",
    "intro": "Forecast the last 20% of the `CO2` series in `df`.",
    "colab": "https://colab.research.google.com/github/KAUST-Academy/2026_YASERF_Introduction_to_AI/blob/main/Labs/Day%204/YASREF_Univariante_Gus_furance_Time_Series.ipynb",
    "steps": [
     {
      "task": "Plot the ACF.",
      "keys": [
       "plot_acf"
      ],
      "sol": "from statsmodels.graphics.tsaplots import plot_acf\n\nplt.figure()\nplot_acf(df[\"CO2\"], lags=40)\nplt.title(\"Autocorrelation of CO2\")\nplt.show()"
     },
     {
      "task": "Plot the PACF. Say in a comment which p you would try.",
      "keys": [
       "plot_pacf"
      ],
      "sol": "from statsmodels.graphics.tsaplots import plot_pacf\n\nplot_pacf(df[\"CO2\"], lags=30)\nplt.title(\"Partial Autocorrelation of CO2\")\nplt.show()"
     },
     {
      "task": "Split the series by time, 80% and 20%.",
      "keys": [
       "iloc"
      ],
      "sol": "def time_split(df, test_size=0.2):\n    df.index = pd.date_range(\"2026-01-01\", periods=len(df), freq=\"1s\")\n    n = len(df)\n    split = int((1 - test_size) * n)\n    return df.iloc[:split], df.iloc[split:]\n\ntrain, test = time_split(df)"
     },
     {
      "task": "Fit an ARIMA model and make one-step predictions for the test part.",
      "keys": [
       "ARIMA",
       "order",
       "fit"
      ],
      "sol": "from statsmodels.tsa.arima.model import ARIMA\n\narima = ARIMA(\n    train[\"CO2\"],\n    order=(3, 0, 1),\n    trend=\"c\",\n    enforce_stationarity=False,\n    enforce_invertibility=False\n)\narima_fit = arima.fit()\n\nfit_ext = arima_fit.apply(df[\"CO2\"])\n\npred = fit_ext.get_prediction(start=int(0.8 * len(df)), end=len(df)-1, dynamic=False)\n\nyhat_arima = pred.predicted_mean.to_numpy()"
     },
     {
      "task": "Report the MAE.",
      "keys": [
       "mean_absolute_error"
      ],
      "sol": "from sklearn.metrics import mean_absolute_error\n\nmae = mean_absolute_error(test, yhat_arima)\nprint(f\"ARIMA(3,0,1) MAE: {mae:.4f}\")"
     }
    ]
   },
   {
    "title": "Polynomial features and Ridge",
    "bonus": 1,
    "intro": "`X_train`, `X_test`, `y_train` and `y_test` are ready.",
    "colab": "https://colab.research.google.com/github/KAUST-Academy/2026_YASERF_Introduction_to_AI/blob/main/Labs/Day%202/chem_Polynomial_Regression_Regularization.ipynb",
    "steps": [
     {
      "task": "Scale the features. Fit the scaler on the training set only.",
      "keys": [
       "StandardScaler",
       "fit_transform",
       "transform"
      ],
      "sol": "# Fit scaler on training data only\nscaler = StandardScaler()\nX_train_scaled = scaler.fit_transform(X_train)\nX_test_scaled = scaler.transform(X_test)\n\nprint(\"Training set scaled:\")\nprint(f\"  Mean: {X_train_scaled.mean():.6f}\")\nprint(f\"  Std: {X_train_scaled.std():.6f}\")\n\nprint(\"\\nTest set scaled:\")\nprint(f\"  Mean: {X_test_scaled.mean():.6f}\")\nprint(f\"  Std: {X_test_scaled.std():.6f}\")"
     },
     {
      "task": "Create degree-2 features and compare Ridge for several values of alpha.",
      "keys": [
       "PolynomialFeatures",
       "Ridge",
       "alpha"
      ],
      "sol": "# Create degree-2 polynomial features\npoly = PolynomialFeatures(degree=2, include_bias=False)\nX_train_poly = poly.fit_transform(X_train_scaled)\nX_test_poly = poly.transform(X_test_scaled)\n\nprint(f\"Polynomial features created: {X_train_poly.shape[1]}\")\nprint(\"\\nTesting different Ridge alpha values...\\n\")\n\n\n# Test different alpha values\nalphas = [0.001, 0.01, 0.1, 1, 10, 100, 1000]\nridge_results = []\n\nfor alpha in alphas:\n    # Train Ridge model\n    ridge_model = Ridge(alpha=alpha)\n    ridge_model.fit(X_train_poly, y_train)\n\n    # Predictions\n    y_train_pred = ridge_model.predict(X_train_poly)\n    y_test_pred = ridge_model.predict(X_test_poly)\n\n    # Metrics\n    train_mse = mean_squared_error(y_train, y_train_pred)\n    test_mse = mean_squared_error(y_test, y_test_pred)\n    train_r2 = r2_score(y_train, y_train_pred)\n    test_r2 = r2_score(y_test, y_test_pred)\n\n    ridge_results.append({\n        'alpha': alpha,\n        'train_mse': train_mse,\n        'test_mse': test_mse,\n        'train_r2': train_r2,\n        'test_r2': test_r2\n    })\n\n    print(f\"Alpha = {alpha:8.3f} | Train MSE: {train_mse:.4f} | Test MSE: {test_mse:.4f} | Gap: {(train_mse-test_mse):.4f}\")\n\nridge_df = pd.DataFrame(ridge_results)"
     }
    ]
   }
  ]
 },
 {
  "id": "p2",
  "q": [
   {
    "title": "Regression: advertising and sales",
    "intro": "Predict `Sales` from the advertising budgets. The data is loaded in `df`.",
    "colab": "https://colab.research.google.com/github/KAUST-Academy/2026_YASERF_Introduction_to_AI/blob/main/Labs/Day%202/Lab1_Regression.ipynb",
    "steps": [
     {
      "task": "Plot the distribution of the target.",
      "keys": [
       "hist"
      ],
      "sol": "# 1. What does our target variable (charges) look like?\ndef check_target_distribution(df, target_column):\n  df[target_column].hist(bins=30, edgecolor='black')\n\n  plt.title(f\"Target Distribution ({target_column})\")\n  plt.xlabel(target_column)\n  plt.ylabel(\"Frequency\")\n  plt.grid(False)\n\n  plt.show()\n\ncheck_target_distribution(df, \"Sales\")"
     },
     {
      "task": "Check for missing values and duplicates.",
      "keys": [
       "isnull",
       "duplicated"
      ],
      "sol": "# 2. Do we have missing values?\ndef check_missing_values(df):\n  missing_values = df.isnull().sum()\n  print(\"Missing Values per Column:\")\n  print(missing_values[missing_values > 0])\n  if missing_values.any():\n    print(\"\\nHandle Missing Values as needed.\")\n  else:\n    print(\"\\nNo Missing Values Found.\")\n\ncheck_missing_values(df)\n\n# 4. Do we have duplicate samples?\ndef check_duplicates(df):\n  duplicates = df.duplicated().sum()\n  print(f\"Number of Duplicate Samples: {duplicates}\")\n  if duplicates > 0:\n    print(\"Dropping Duplicates...\")\n    df.drop_duplicates(inplace=True)\n    print(\"Duplicates Dropped.\")\n  else:\n    print(\"No Duplicate Samples Found.\")\n\ncheck_duplicates(df)"
     },
     {
      "task": "Scale the features with MinMaxScaler, but not the target.",
      "keys": [
       "MinMaxScaler",
       "fit_transform"
      ],
      "sol": "from sklearn.preprocessing import MinMaxScaler\n\nfeatures = df.columns.drop(\"Sales\")  # DON'T SCALE THE TARGET\n\nscaler = MinMaxScaler()\ndf[features] = scaler.fit_transform(df[features])\ndf.head()"
     },
     {
      "task": "Create X and y.",
      "keys": [
       "drop",
       "Sales"
      ],
      "sol": "X = df.drop(\"Sales\", axis=1).astype(float)\ny = df['Sales'].astype(float)"
     },
     {
      "task": "Define at least three regression models. Include Ridge or Lasso.",
      "keys": [
       "alpha"
      ],
      "sol": "from sklearn.linear_model import Ridge, Lasso\nfrom sklearn.svm import SVR\nfrom sklearn.tree import DecisionTreeRegressor\nfrom sklearn.ensemble import RandomForestRegressor\nfrom lightgbm import LGBMRegressor\nfrom catboost import CatBoostRegressor\n\nmodels = {\n  \"Ridge Regression\": Ridge(alpha=1.0, max_iter=10000),\n  \"LASSO Regression\": Lasso(alpha=1.0,  max_iter=10000),\n  \"Support Vector Machine\": SVR(kernel='rbf'),\n  \"Decision Tree Regressor\": DecisionTreeRegressor(max_depth=10),\n  \"Random Forest Regressor\": RandomForestRegressor(n_estimators=200),\n  \"LightGBM\": LGBMRegressor(verbose=-1),\n  \"CatBoost\": CatBoostRegressor(verbose=0)\n}"
     },
     {
      "task": "Train them with 5 folds. Report MSE, RMSE and R².",
      "keys": [
       "KFold",
       "fit",
       "predict",
       "r2_score"
      ],
      "sol": "kf = KFold(n_splits=5, shuffle=True, random_state=42)\n\nfor fold_idx, (train_index, test_index) in enumerate(kf.split(X)):\n  print(f\"\\nFold {fold_idx + 1}/{n_splits}\")\n\n  X_train, X_test = X.iloc[train_index], X.iloc[test_index]\n  y_train, y_test = y.iloc[train_index], y.iloc[test_index]\n\n  for model_name, model in models.items():\n    print(f\"Training {model_name}...\")\n\n    # Train\n    model.fit(X_train, y_train)\n\n    # Predict\n    y_pred = model.predict(X_test)\n\n    # Calculate metrics\n    mse = sklearn_mse(y_test, y_pred)\n    rmse = np.sqrt(mse)\n    r2 = r2_score(y_test, y_pred)\n\n    # Store results\n    all_results[model_name][\"mse\"].append(mse)\n    all_results[model_name][\"rmse\"].append(rmse)\n    all_results[model_name][\"r2\"].append(r2)"
     },
     {
      "task": "Compare with a baseline that predicts the mean.",
      "keys": [
       "mean"
      ],
      "sol": "# Calculate the baseline predictions (mean of the target)\nbaseline_pred = np.full_like(y, y.mean())\n\n# Evaluate the baseline\nbaseline_mse = sklearn_mse(y, baseline_pred)\nbaseline_rmse = np.sqrt(baseline_mse)\nbaseline_r2 = r2_score(y, baseline_pred)\n\nprint(f\"Baseline MSE (using mean target): {baseline_mse:.4f}\")\nprint(f\"Baseline RMSE (using mean target): {baseline_rmse:.4f}\")\nprint(f\"Baseline R2 (using mean target): {baseline_r2:.4f}\")"
     }
    ]
   },
   {
    "title": "Deep learning: handwritten digits (PyTorch)",
    "intro": "Classify MNIST images (1×28×28) into 10 digits.",
    "colab": "https://colab.research.google.com/github/KAUST-Academy/2026_YASERF_Introduction_to_AI/blob/main/Labs/Day%205/Lab1_Images_with_PyTorch.ipynb",
    "steps": [
     {
      "task": "Load the training and test sets as tensors.",
      "keys": [
       "MNIST",
       "train"
      ],
      "sol": "# Training dataset\ntrain_dataset = MNIST(\n    root='./datasets',     # Dataset storage path\n    train=True,            # Use training data\n    transform=to_tensor,   # Convert images to tensors\n    download=True          # Download if not available\n)\n\n# Testing dataset\ntest_dataset = MNIST(\n    root='./datasets',     # Dataset storage path\n    train=False,           # Use test data\n    transform=to_tensor,   # Convert images to tensors\n    download=True          # Download if not available\n)\n\n# print one sample from the dataset\n# Each sample consists of an image tensor and its label\nsample_image, sample_label = train_dataset[0]\n\nprint(f\"\\n Image shape: {sample_image.shape}\")  # (1, 28, 28)\nprint(f\"Label: {sample_label}\")"
     },
     {
      "task": "Create the data loaders.",
      "keys": [
       "DataLoader",
       "batch_size"
      ],
      "sol": "# DataLoader for training data\ntrain_loader = DataLoader(\n    train_dataset,\n    batch_size=32,\n    shuffle=True,\n    num_workers=2\n)\n# DataLoader for test/validation data\ntest_loader = DataLoader(\n    test_dataset,\n    batch_size=32,\n    shuffle=False,\n    num_workers=2\n)\n# Get the first batch from the training DataLoader\nX_batch, y_batch = next(iter(train_loader))\nprint(f\"Training batch input shape: {X_batch.shape}\")\nprint(f\"Training batch labels shape: {y_batch.shape}\")"
     },
     {
      "task": "Write a network with two hidden layers.",
      "keys": [
       "nn.Module",
       "nn.Linear",
       "forward"
      ],
      "sol": "class NN3Layer(nn.Module):\n\n    def __init__(self, input_dim, hidden_dim, output_dim):\n        super(NN3Layer, self).__init__()\n\n        # First linear layer: input features -> hidden layer\n        self.layer1 = nn.Linear(input_dim, hidden_dim)\n\n        # Second linear layer: hidden layer -> hidden layer\n        self.layer2 = nn.Linear(hidden_dim, hidden_dim)\n\n        # Output layer: hidden layer -> number of classes (logits)\n        self.layer3 = nn.Linear(hidden_dim, output_dim)\n\n        # ReLU activation for non-linearity\n        self.relu = nn.ReLU()\n\n    # Defines how input data flows through the network\n    def forward(self, x):\n        # First hidden layer\n        z1 = self.layer1(x)\n        a1 = self.relu(z1)\n\n        # Second hidden layer\n        z2 = self.layer2(a1)\n        a2 = self.relu(z2)\n\n        # Output layer (raw scores / logits)\n        output = self.layer3(a2) # there is something missing here, remember? :)\n\n        return output"
     },
     {
      "task": "Write the training function. Remember to flatten the images.",
      "keys": [
       "zero_grad",
       "backward",
       "step"
      ],
      "sol": "def train_one_epoch(model, optimizer, criterion, train_loader, device):\n    # Set the model to training mode\n    model.train()\n\n    running_loss = 0.0\n\n    for X_batch, y_batch in train_loader:\n        # Move batch to the selected device\n        X_batch = X_batch.view(X_batch.size(0), -1).to(device)\n        y_batch = y_batch.to(device)\n\n        # Forward pass\n        outputs = model(X_batch) # shape: (batch_size, 10)\n        loss = criterion(outputs, y_batch)\n\n        # Backward pass & optimization\n        optimizer.zero_grad()   # Clear previous gradients\n        loss.backward()         # Compute gradients\n        optimizer.step()        # Update model parameters\n\n        running_loss += loss.item()\n\n    # Average loss over all batches\n    avg_loss = running_loss / len(train_loader)\n\n    return avg_loss"
     },
     {
      "task": "Write the validation function.",
      "keys": [
       "eval",
       "no_grad",
       "argmax"
      ],
      "sol": "def validate(model, criterion, test_loader, device):\n    # Set the model to evaluation mode\n    model.eval()\n\n    running_loss = 0.0\n    correct = 0\n    total = 0\n\n    with torch.no_grad():\n        for X_batch, y_batch in test_loader:\n            # Move data to device\n            X_batch = X_batch.view(X_batch.size(0), -1).to(device)\n            y_batch = y_batch.to(device)\n\n            # Forward pass\n            outputs = model(X_batch)  # shape: (batch_size, 10)\n            loss = criterion(outputs, y_batch)\n            running_loss += loss.item()\n\n            # Apply Softmax to get probabilities\n            probabilities = F.softmax(outputs, dim=1)\n\n            # Multiclass predictions\n            predicted = torch.argmax(probabilities, dim=1)\n\n            # Accuracy calculation\n            correct += (predicted == y_batch).sum().item()\n            total += y_batch.size(0)\n\n    avg_loss = running_loss / len(test_loader)\n    accuracy = correct / total\n\n    return avg_loss, accuracy"
     },
     {
      "task": "Create the model, the loss and the optimizer.",
      "keys": [
       "CrossEntropyLoss",
       "parameters"
      ],
      "sol": "# Device setup\ndevice = torch.device(\"cuda\" if torch.cuda.is_available() else \"cpu\")\n\n# Model parameters\ninput_dim = 28 * 28   # MNIST images flattened\nhidden_dim = 14      # Design choice\noutput_dim = 10       # Digits 0–9\n\n# Instantiate model\nmodel = NN3Layer(input_dim, hidden_dim, output_dim).to(device)\n\n# Print the model architecture\nprint(\"Model Architecture:\\n\")\nprint(model)\n\n# Calculate the total number of trainable parameters\ntotal_params = sum(p.numel() for p in model.parameters() if p.requires_grad)\nprint(f\"\\nTotal trainable parameters: {total_params}\")\n\nnum_epochs = 10\nlearning_rate = 0.001\n\n# Define criterion (loss function) - using CrossEntropyLoss as model now outputs logits\ncriterion = nn.CrossEntropyLoss()\n# Define optimizer\noptimizer = Adam(model.parameters(), learning_rate)"
     },
     {
      "task": "Train the model and print the results.",
      "keys": [
       "for",
       "range"
      ],
      "sol": "# Run Training\ntrain_losses = []\nval_losses = []\nval_accuracies = []\n\nprint('Starting Training...')\nfor epoch in range(num_epochs):\n    # Train one epoch\n    train_loss = train_one_epoch(model, optimizer, criterion, train_loader, device)\n\n    # Validate\n    val_loss, val_accuracy = validate(model, criterion, test_loader, device)\n\n    train_losses.append(train_loss)\n    val_losses.append(val_loss)\n    val_accuracies.append(val_accuracy)\n\n    print(f'Epoch [{epoch+1}/{num_epochs}], Train Loss: {train_loss:.4f}, Val Loss: {val_loss:.4f}, Val Accuracy: {val_accuracy:.4f}')\n\nprint('Training Complete!')"
     },
     {
      "task": "Save the trained weights.",
      "keys": [
       "save",
       "state_dict"
      ],
      "sol": "# Save the trained model parameters\ntorch.save(model.state_dict(), \"mnist_nn3layer.pth\")\n\nprint(\"Model saved successfully!\")"
     }
    ]
   },
   {
    "title": "Unsupervised learning: PCA and K-Means",
    "intro": "`X` holds 5,000 flattened digit images (784 columns). `y` is only for plots.",
    "colab": "https://colab.research.google.com/github/KAUST-Academy/2026_YASERF_Introduction_to_AI/blob/main/Labs/Day%205/Lab2_UnsupervisedLearning.ipynb",
    "steps": [
     {
      "task": "Fit a PCA and calculate the cumulative explained variance.",
      "keys": [
       "PCA",
       "cumsum"
      ],
      "sol": "# We use n_components = total features (784) to analyze the importance of every component.\n# In reality, if we wanted to actually compress the data to a smaller size, we would pick a smaller number (e.g., 50).\npca_full = PCA(n_components=28*28)  \npca_full.fit(X)\n\n# Calculate cumulative variance\ncumulative_variance = np.cumsum(pca_full.explained_variance_ratio_)"
     },
     {
      "task": "How many components keep 80% to 95% of the variance?",
      "keys": [
       "argmax"
      ],
      "sol": "# Create 5 targets from 0.80 (80%) to 0.95 (95%)\ntargets = np.linspace(0.80, 0.95, 5)\n\nfor target in targets:\n  # Find the first index where variance is >= target\n  # np.argmax returns the index of the first True value\n  n_components = np.argmax(cumulative_variance >= target) + 1\n\n  print(f\"To keep {target:.2%} variance, you need {n_components} components.\")"
     },
     {
      "task": "Reduce X to 2D with PCA.",
      "keys": [
       "n_components",
       "fit_transform"
      ],
      "sol": "# Apply PCA to reduce to 2D for visualization\npca = PCA(n_components=2)\nX_pca = pca.fit_transform(X)\n\nprint(f\"Original shape: {X.shape}\")\nprint(f\"After PCA: {X_pca.shape}\")\nprint(f\"Variance explained by 2 components: {pca.explained_variance_ratio_.sum():.2%}\")"
     },
     {
      "task": "Reduce X to 2D with t-SNE.",
      "keys": [
       "TSNE",
       "fit_transform"
      ],
      "sol": "# Apply t-SNE \nprint(\"Running t-SNE... (this may take a minute)\")\n\ntsne = TSNE(\n  n_components=2,\n  random_state=42,\n)\nX_tsne = tsne.fit_transform(X)\n\nprint(f\"After t-SNE: {X_tsne.shape}\")"
     },
     {
      "task": "Use the elbow method for k from 2 to 15.",
      "keys": [
       "KMeans",
       "inertia_"
      ],
      "sol": "# Let's first demonstrate the Elbow Method\nwcss = []  # Within-Cluster Sum of Squares\nk_range = range(2, 16)\n\nfor k in k_range:\n  kmeans = KMeans(n_clusters=k, random_state=42, n_init=10)\n  kmeans.fit(X_tsne)  # Using t-SNE reduced data\n  wcss.append(kmeans.inertia_)\n\n# Plot the Elbow\nplt.figure(figsize=(10, 5))\nplt.plot(k_range, wcss, 'bo-')\nplt.axvline(x=10, color='r', linestyle='--', label='k=10 (true # of digits)')\nplt.xlabel('Number of Clusters (k)')\nplt.ylabel('WCSS (Within-Cluster Sum of Squares)')\nplt.title('Elbow Method for Optimal k')\nplt.legend()\nplt.grid(True, alpha=0.3)\nplt.show()"
     },
     {
      "task": "Run K-Means with k = 10 on both 2D versions.",
      "keys": [
       "fit_predict"
      ],
      "sol": "K = 10  # Apply K-Means with k=10\nn_init = 10 # Repeat the clustering process 10 times \n\nkmeans = KMeans(n_clusters=K, random_state=42, n_init=n_init)\n\npca_clusters = kmeans.fit_predict(X_pca)  # Using PCA reduced data\ntsne_clusters = kmeans.fit_predict(X_tsne)  # Using t-SNE reduced data\n\nprint(f\"clusters: {np.unique(pca_clusters)}\")"
     }
    ]
   },
   {
    "title": "Time series with SARIMA",
    "bonus": 1,
    "intro": "Forecast `CO2`. The data is loaded in `df`.",
    "colab": "https://colab.research.google.com/github/KAUST-Academy/2026_YASERF_Introduction_to_AI/blob/main/Labs/Day%204/YASREF_Gus_furance_Time_Series.ipynb",
    "steps": [
     {
      "task": "Plot the ACF.",
      "keys": [
       "plot_acf"
      ],
      "sol": "from statsmodels.graphics.tsaplots import plot_acf\n\nplt.figure()\nplot_acf(df[\"CO2\"], lags=40)  # set lags to whatever range you want, e.g. 1–40\nplt.title(\"Autocorrelation of CO2\")\nplt.show()"
     },
     {
      "task": "Create the lag table and split it by time.",
      "keys": [
       "shift",
       "dropna",
       "iloc"
      ],
      "sol": "\ndf[\"GasRate_lag4\"] = df[\"InputGasRate\"].shift(4)\ndf[\"GasRate_lag5\"] = df[\"InputGasRate\"].shift(5)\ndf[\"GasRate_lag6\"] = df[\"InputGasRate\"].shift(6)\n\ndf[\"CO2_lag1\"] = df[\"CO2\"].shift(1)\ndf[\"CO2_lag2\"] = df[\"CO2\"].shift(2)\ndf[\"CO2_lag3\"] = df[\"CO2\"].shift(3)\ndf.head()\n\nlag_df = df.dropna()\n\nprint(\"Correlation between features: \")\nlag_df[[\n    \"InputGasRate\",\n\n    \"GasRate_lag4\",\n    \"GasRate_lag5\",\n    \"GasRate_lag6\",\n    \"CO2_lag1\",\n    \"CO2_lag2\",\n    \"CO2_lag3\",\n    \"CO2\"\n]].corr()\n\ndef time_split(df, test_size=0.2):\n    # Fake date but same sampling rate\n    df.index = pd.date_range(\"2026-01-01\", periods=len(df), freq=\"1s\")\n    n = len(df)\n    split = int((1 - test_size) * n)\n    return df.iloc[:split], df.iloc[split:]\n\ntrain, test = time_split(lag_df)\n\n# Array to save all results\nresults = []\n\nX_cols = [\n    \"InputGasRate\",\n    \"GasRate_lag4\",\n    \"GasRate_lag5\",\n    \"GasRate_lag6\",\n    \"CO2_lag1\",\n    \"CO2_lag2\",\n    \"CO2_lag3\",\n]\n\nX_train = train[X_cols]\ny_train = train[\"CO2\"].values\nX_test  = test[X_cols]\ny_test = test[\"CO2\"].values"
     },
     {
      "task": "Fit a SARIMA model with a season of 5 steps and evaluate it.",
      "keys": [
       "SARIMAX",
       "seasonal_order",
       "fit"
      ],
      "sol": "from sklearn.metrics import mean_absolute_error, mean_squared_error, mean_absolute_percentage_error\nimport numpy as np\n\ndef evaluate(y_true, y_pred, name):\n    y_true = np.array(y_true)\n    y_pred = np.array(y_pred)\n\n    # SMAPE needs custom implementation\n    smape = np.mean(2 * np.abs(y_pred - y_true) / (np.abs(y_true) + np.abs(y_pred))) * 100\n\n    return {\n        \"model\": name,\n        \"MAE\": mean_absolute_error(y_true, y_pred),\n        \"RMSE\": np.sqrt(mean_squared_error(y_true, y_pred)),\n        \"MAPE\": mean_absolute_percentage_error(y_true, y_pred) * 100,  # sklearn returns decimal, multiply by 100 for percentage\n        \"SMAPE\": smape\n    }\n\n# ------------------------------------------------------------\n# B) SARIMA\n# ------------------------------------------------------------\nfrom statsmodels.tsa.statespace.sarimax import SARIMAX\n\nsarima = SARIMAX(\n    y_train,\n    order=(2, 0, 1),\n    seasonal_order=(1, 0, 1, 5),\n    trend=\"c\",\n    enforce_stationarity=False,\n    enforce_invertibility=False\n)\nsarima_fit = sarima.fit(disp=False)\n\n# 2) Apply fixed params to FULL series (no refit)\nsarima_fit_ext = sarima_fit.apply(lag_df[\"CO2\"])\n\n# 3) One-step-ahead predictions on the test window (uses true past observations)\npred = sarima_fit_ext.get_prediction(start=int(0.8 * len(lag_df)), end=len(lag_df[\"CO2\"])-1, dynamic=False)\n\nyhat_sarima = pred.predicted_mean.to_numpy()\n\n# 4) Evaluate\nresults.append(evaluate(y_test, yhat_sarima, \"SARIMA(2,0,1)x(1,0,1,5) - 1step\"))"
     }
    ]
   }
  ]
 },
 {
  "id": "p3",
  "q": [
   {
    "title": "Multi-class classification: air quality",
    "intro": "Predict `Air Quality` (4 classes). The data is loaded in `df`.",
    "colab": "https://colab.research.google.com/github/KAUST-Academy/2026_YASERF_Introduction_to_AI/blob/main/Labs/Day%202/Lab3_MultiClassClassification.ipynb",
    "steps": [
     {
      "task": "Check the target for imbalance.",
      "keys": [
       "Air Quality"
      ],
      "sol": "# 1. Is the target imbalanced?\ndef check_target_imbalance(df, target_column):\n  print(\"Target Distribution:\")\n\n  df[target_column].hist()  # Yeah you can just do this :)\n  plt.show()\n\ncheck_target_imbalance(df, \"Air Quality\")"
     },
     {
      "task": "Check for missing values and duplicates.",
      "keys": [
       "isnull",
       "duplicated"
      ],
      "sol": "# 2. Do we have missing values?\ndef check_missing_values(df):\n\n  # Get missing values using pandas\n  missing_values = df.isnull().sum()\n\n  print(\"Missing Values per Column:\")\n  print(missing_values[missing_values > 0])\n\n  if missing_values.any():\n    print(\"\\nHandle Missing Values as needed.\")\n  else:\n    print(\"\\nNo Missing Values Found.\")\n\ncheck_missing_values(df)\n\n# 4. Check for duplicates\ndef check_duplicates(df):\n\n  #TODO: get duplicated data using pandas\n  duplicates = df.duplicated().sum()\n\n  print(f\"Number of Duplicate Samples: {duplicates}\")\n  if duplicates > 0:\n    print(\"Dropping Duplicates...\")\n    df.drop_duplicates(inplace=True)\n    print(\"Duplicates Dropped.\")\n  else:\n    print(\"No Duplicate Samples Found.\")\n\ncheck_duplicates(df)"
     },
     {
      "task": "Encode the target.",
      "keys": [
       "LabelEncoder",
       "fit_transform"
      ],
      "sol": "from sklearn.preprocessing import LabelEncoder\nle = LabelEncoder()\n\n# Encode the target column\ndf['Air Quality'] = le.fit_transform(df['Air Quality'])\n\ndf"
     },
     {
      "task": "Scale the numerical columns, but not the target. Then create X and y.",
      "keys": [
       "MinMaxScaler",
       "fit_transform"
      ],
      "sol": "from sklearn.preprocessing import MinMaxScaler\n\n# Pick only the numerical columns, NOT the target\nnumerical_cols = df.select_dtypes(include=[\"number\"]).columns.drop(\"Air Quality\")\n\nscaler = MinMaxScaler()\n\n# scale the `numerical_cols`\ndf[numerical_cols] = scaler.fit_transform(df[numerical_cols])\n\ndf.head()\n\n# Prepare the data as X and y\n\nX = df.drop(\"Air Quality\", axis=1).astype(float)\ny = df[\"Air Quality\"].astype(float)"
     },
     {
      "task": "Define at least three classifiers.",
      "keys": [
       "Classifier"
      ],
      "sol": "# Import models\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.svm import SVC\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import RandomForestClassifier\nfrom xgboost import XGBClassifier\nfrom catboost import CatBoostClassifier\n\n# TODO: Define models with hyperparameters of your choice\nmodels = {\n  \"LR\": LogisticRegression(\n      max_iter=1000\n  ),\n  \"KNN\": KNeighborsClassifier(\n      n_neighbors=3,\n  ),\n  \"SVM\": SVC(\n      kernel='rbf',\n      C=1.0\n  ),\n  \"Decision Tree\": DecisionTreeClassifier(\n      max_depth=16\n  ),\n  \"Random Forest\": RandomForestClassifier(\n      n_estimators=200,\n      max_depth=10\n  ),\n  \"XGBoost\": XGBClassifier(\n      verbosity=0,\n      n_estimators=280,\n      max_depth=10,\n  ),\n  \"CatBoost\": CatBoostClassifier(\n      verbose=0,\n      n_estimators=200,\n      max_depth=4\n  )\n}"
     },
     {
      "task": "Train them with 3 stratified folds. Report accuracy and macro F1.",
      "keys": [
       "StratifiedKFold",
       "fit",
       "predict",
       "macro"
      ],
      "sol": "from sklearn.model_selection import StratifiedKFold\nfrom sklearn.metrics import accuracy_score, f1_score\n\nn_splits = 3 # K=3 Folds\n\nskf = StratifiedKFold(n_splits=n_splits, shuffle=True, random_state=42)\n\nfor fold_idx, (train_index, test_index) in enumerate(skf.split(X, y)):\n  print(f\"\\nFold {fold_idx + 1}/{n_splits}\")\n\n  # Get the train & test split for this fold\n  X_train, X_test = X.iloc[train_index], X.iloc[test_index]\n  y_train, y_test = y.iloc[train_index], y.iloc[test_index]\n\n  # Train & Validate Models\n  for model_name, model in models.items():\n\n    print(f\"Training {model_name}...\")\n\n    # Fit the model on train data\n    model.fit(X_train, y_train)\n\n    # Use the model to predict the test data\n    y_pred = model.predict(X_test)\n\n    # Calculate evaluation metrics\n    accuracy = accuracy_score(y_test, y_pred)\n    f1 = f1_score(y_test, y_pred, average='macro')  # for multiclass f1 score, you should set the average hyperparameter (\"macro\", \"micro\", \"weighted\")\n\n    results[model_name]['accuracy'].append(accuracy)\n    results[model_name]['f1'].append(f1)"
     }
    ]
   },
   {
    "title": "Deep learning: autoencoder (PyTorch)",
    "intro": "Compress MNIST images to 32 numbers and rebuild them.",
    "colab": "https://colab.research.google.com/github/KAUST-Academy/2026_YASERF_Introduction_to_AI/blob/main/Labs/Day%205/Lab2_UnsupervisedLearning.ipynb",
    "steps": [
     {
      "task": "Write an autoencoder with a 32-number bottleneck.",
      "keys": [
       "nn.Module",
       "nn.Linear",
       "encoder",
       "decoder"
      ],
      "sol": "class Autoencoder(nn.Module):\n\n  # latent_dim (bottleneck size) = 32\n  def __init__(self, latent_dim=32):\n    super(Autoencoder, self).__init__()\n\n    # Encoder: compress 784 → latent_dim\n    self.encoder = nn.Sequential(\n      nn.Linear(784, 256),\n      nn.ReLU(),\n      nn.Linear(256, 64),\n      nn.ReLU(),\n      nn.Linear(64, latent_dim),\n      nn.ReLU()\n    )\n\n    # Decoder: expand latent_dim → 784\n    self.decoder = nn.Sequential(\n      nn.Linear(latent_dim, 64),\n      nn.ReLU(),\n      nn.Linear(64, 256),\n      nn.ReLU(),\n      nn.Linear(256, 784),\n      nn.Sigmoid()  # Output between 0-1 (like pixel values)\n    )\n\n  def encode(self, x):\n    # fyi x shape is (batch, 1, 28, 28)\n    batch_size = x.size(0)\n\n    x = x.view(batch_size, -1) # changes the shape to (batch, 784)\n\n    z = self.encoder(x) # encode from 784D to 32D\n\n    return z\n\n  def decode(self, z):\n    # fyi z shape is (batch, 32)\n    batch_size = z.size(0)\n\n    x_hat = self.decoder(z) # decode from 32D to 784D\n\n    # changes the shape to image again (batch, 1, 28, 28)\n    x_hat = x_hat.view(batch_size, 1, 28, 28)\n\n    return x_hat\n\n  def forward(self, x):\n    z = self.encode(x)\n    x_hat = self.decode(z)\n    return x_hat"
     },
     {
      "task": "Load MNIST and create the data loaders.",
      "keys": [
       "MNIST",
       "DataLoader"
      ],
      "sol": "# Prepare data\ntrain_dataset = MNIST(\n  root='./data',\n  train=True,\n  transform=ToTensor(),\n  download=True\n)\n\ntest_dataset = MNIST(\n  root='./data',\n  train=False,\n  transform=ToTensor(),\n  download=True\n)\n\nBATCH_SIZE = 128\n\ntrain_loader = DataLoader(train_dataset, batch_size=BATCH_SIZE, shuffle=True)\n\ntest_loader = DataLoader(test_dataset, batch_size=BATCH_SIZE, shuffle=False)"
     },
     {
      "task": "Choose the device, the loss and the optimizer.",
      "keys": [
       "MSELoss",
       "parameters"
      ],
      "sol": "# Create model\nLATENT_DIM = 32\nmodel = Autoencoder(latent_dim=LATENT_DIM)\n\nprint(\"Autoencoder Architecture:\")\nprint(model)\n\n# Setup training\ndevice = torch.device('cuda' if torch.cuda.is_available() else 'cpu')\nprint(f\"Using device: {device}\")\n\nmodel = model.to(device)\n\n# MSE Loss for reconstruction\ncriterion = nn.MSELoss()\n\n# Optimizer\nLEARNING_RATE = 0.001\noptimizer = Adam(model.parameters(), lr=LEARNING_RATE)\n\nNUM_EPOCHS = 10"
     },
     {
      "task": "Train it. The target is the input itself.",
      "keys": [
       "zero_grad",
       "backward",
       "step"
      ],
      "sol": "# Training loop\ntrain_losses = []\n\nfor epoch in range(NUM_EPOCHS):\n  model.train()\n  epoch_loss = 0.0\n\n  for X_batch, _ in train_loader:  # We don't need y labels!\n    X_batch = X_batch.to(device)\n\n    # Forward pass (forward function)\n    X_hat = model(X_batch)\n\n    # Compute loss (compare original vs reconstruction)\n    loss = criterion(X_hat, X_batch)\n\n    # Backward pass\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\n\n    epoch_loss += loss.item()\n\n  avg_loss = epoch_loss / len(train_loader)\n  train_losses.append(avg_loss)\n\n  print(f\"Epoch [{epoch+1:2d}/{NUM_EPOCHS}] | Loss: {avg_loss:.6f}\")"
     },
     {
      "task": "Generate new images from random vectors.",
      "keys": [
       "randn",
       "decode"
      ],
      "sol": "# Generate new images by sampling from latent space\nmodel.eval()\n\n# Sample random vectors from the latent space\n# We'll sample from a normal distribution with similar statistics to encoded data\nn_samples = 16\nz_random = torch.randn(n_samples, LATENT_DIM) * 2\nz_random = z_random.to(device)\n\nwith torch.no_grad():\n  generated = model.decode(z_random)\n\ngenerated = generated.cpu()\n\n# Plot generated images\nfig, axes = plt.subplots(2, 8, figsize=(16, 5))\n\nfor i, ax in enumerate(axes.flat):\n  ax.imshow(generated[i].squeeze(), cmap='gray')\n  ax.axis('off')\n\nplt.suptitle('Generated Images (from random latent vectors)', fontsize=14)\nplt.tight_layout()\nplt.show()"
     }
    ]
   },
   {
    "title": "Time series: CO2 with lags and extra inputs",
    "intro": "Forecast `CO2` from its own past and from `InputGasRate`. The data is loaded in `df`.",
    "colab": "https://colab.research.google.com/github/KAUST-Academy/2026_YASERF_Introduction_to_AI/blob/main/Labs/Day%204/YASREF_Gus_furance_Time_Series.ipynb",
    "steps": [
     {
      "task": "Create lags 4, 5, 6 of the gas rate and lags 1, 2, 3 of CO2.",
      "keys": [
       "shift"
      ],
      "sol": "\ndf[\"GasRate_lag4\"] = df[\"InputGasRate\"].shift(4)\ndf[\"GasRate_lag5\"] = df[\"InputGasRate\"].shift(5)\ndf[\"GasRate_lag6\"] = df[\"InputGasRate\"].shift(6)\n\ndf[\"CO2_lag1\"] = df[\"CO2\"].shift(1)\ndf[\"CO2_lag2\"] = df[\"CO2\"].shift(2)\ndf[\"CO2_lag3\"] = df[\"CO2\"].shift(3)\ndf.head()"
     },
     {
      "task": "Drop the rows without a complete past, then split by time.",
      "keys": [
       "dropna",
       "iloc"
      ],
      "sol": "lag_df = df.dropna()\n\nprint(\"Correlation between features: \")\nlag_df[[\n    \"InputGasRate\",\n\n    \"GasRate_lag4\",\n    \"GasRate_lag5\",\n    \"GasRate_lag6\",\n    \"CO2_lag1\",\n    \"CO2_lag2\",\n    \"CO2_lag3\",\n    \"CO2\"\n]].corr()\n\ndef time_split(df, test_size=0.2):\n    # Fake date but same sampling rate\n    df.index = pd.date_range(\"2026-01-01\", periods=len(df), freq=\"1s\")\n    n = len(df)\n    split = int((1 - test_size) * n)\n    return df.iloc[:split], df.iloc[split:]\n\ntrain, test = time_split(lag_df)\n\n# Array to save all results\nresults = []\n\nX_cols = [\n    \"InputGasRate\",\n    \"GasRate_lag4\",\n    \"GasRate_lag5\",\n    \"GasRate_lag6\",\n    \"CO2_lag1\",\n    \"CO2_lag2\",\n    \"CO2_lag3\",\n]\n\nX_train = train[X_cols]\ny_train = train[\"CO2\"].values\nX_test  = test[X_cols]\ny_test = test[\"CO2\"].values"
     },
     {
      "task": "Write a function that returns MAE, RMSE, MAPE and SMAPE.",
      "keys": [
       "mean_absolute_error",
       "sqrt"
      ],
      "sol": "from sklearn.metrics import mean_absolute_error, mean_squared_error, mean_absolute_percentage_error\nimport numpy as np\n\ndef evaluate(y_true, y_pred, name):\n    y_true = np.array(y_true)\n    y_pred = np.array(y_pred)\n\n    # SMAPE needs custom implementation\n    smape = np.mean(2 * np.abs(y_pred - y_true) / (np.abs(y_true) + np.abs(y_pred))) * 100\n\n    return {\n        \"model\": name,\n        \"MAE\": mean_absolute_error(y_true, y_pred),\n        \"RMSE\": np.sqrt(mean_squared_error(y_true, y_pred)),\n        \"MAPE\": mean_absolute_percentage_error(y_true, y_pred) * 100,  # sklearn returns decimal, multiply by 100 for percentage\n        \"SMAPE\": smape\n    }"
     },
     {
      "task": "Evaluate the naive baseline: the last CO2 value.",
      "keys": [
       "CO2_lag1"
      ],
      "sol": "# Baseline is the t-1 value, which is hard to beat!\nyhat_naive = test[\"CO2_lag1\"].values\n\nresults.append(evaluate(y_test, yhat_naive, \"Baseline: CO2(t-1)\"))"
     },
     {
      "task": "Train a linear regression and a random forest on the lags.",
      "keys": [
       "fit",
       "predict"
      ],
      "sol": "from sklearn.linear_model import LinearRegression\n\nlr = LinearRegression()\nlr.fit(X_train, y_train)\n\nyhat_lr = lr.predict(X_test)\nresults.append(evaluate(y_test, yhat_lr, \"Linear Regression\"))\n\nfrom sklearn.ensemble import RandomForestRegressor\n\nrf = RandomForestRegressor(\n    n_estimators=500,\n    max_depth=None,\n    min_samples_leaf=2,\n    random_state=42,\n    n_jobs=-1\n)\nrf.fit(X_train, y_train)\n\nyhat_rf = rf.predict(X_test)\nresults.append(evaluate(y_test, yhat_rf, \"Random Forest\"))"
     },
     {
      "task": "Fit a SARIMAX model with the gas rate as extra input.",
      "keys": [
       "SARIMAX",
       "exog",
       "order"
      ],
      "sol": "# ------------------------------------------------------------\n# C) SARIMAX with Exogenous Variables (1-step prediction, no leakage)\n# ------------------------------------------------------------\nfrom statsmodels.tsa.statespace.sarimax import SARIMAX\n\nexog_cols = [\n    \"InputGasRate\",\n    \"GasRate_lag4\",\n    \"GasRate_lag5\",\n    \"GasRate_lag6\",\n]\nexog = lag_df[exog_cols]\n\nsplit = int(0.8 * len(lag_df))\n\n# 1) Fit ONLY on train\nsarimax = SARIMAX(\n    y_train,\n    exog=exog.iloc[:split],\n    order=(2, 0, 1),\n    seasonal_order=(1, 0, 1, 10),\n    trend=\"c\",\n    enforce_stationarity=False,\n    enforce_invertibility=False\n)\nsarimax_fit = sarimax.fit(disp=False)\n\n# 2) Apply fixed params to FULL series (no refit) + FULL exog\nsarimax_fit_ext = sarimax_fit.apply(endog=lag_df[\"CO2\"], exog=exog)\n\n# 3) One-step-ahead predictions on test window (uses true past y)\npred = sarimax_fit_ext.get_prediction(\n    start=split,\n    end=len(lag_df[\"CO2\"]) - 1,\n    dynamic=False\n)\n\nyhat_sarimax = pred.predicted_mean.to_numpy()\n\n# 4) Evaluate\nresults.append(evaluate(y_test, yhat_sarimax, \"SARIMAX(2,0,1)x(1,0,1,10) + exog - 1step\"))"
     }
    ]
   },
   {
    "title": "Tune XGBoost with grid search",
    "bonus": 1,
    "intro": "Predict `Class`. The file is `qsar-biodeg.csv`.",
    "colab": "https://colab.research.google.com/github/KAUST-Academy/2026_YASERF_Introduction_to_AI/blob/main/Labs/Day%202/Extra_chem_hidden_features_Logistic_Regression.ipynb",
    "steps": [
     {
      "task": "Load the data, map the target to 0 and 1, split and scale.",
      "keys": [
       "map",
       "train_test_split",
       "stratify"
      ],
      "sol": "# Load dataset\ndf = pd.read_csv(os.path.join(path, 'qsar-biodeg.csv'))\n\n# Map: 1 → NRB (0), 2 → RB (1)\ndf['Class'] = df['Class'].map({1: 0, 2: 1})\n\n# Split features and labels\nX = df.drop('Class', axis=1)\ny = df['Class']\n\n# Split into train/test sets (stratify to preserve class ratio)\nX_train, X_test, y_train, y_test = train_test_split(\n    X, y, test_size=0.2, stratify=y, random_state=42\n)\n\n# Scale numerical features (fit on train only)\nscaler = StandardScaler()\nX_train_scaled = scaler.fit_transform(X_train)\nX_test_scaled  = scaler.transform(X_test)\n\n# Convert back to DataFrames (optional for exploration)\nX_train_scaled = pd.DataFrame(X_train_scaled, columns=X.columns)\nX_test_scaled  = pd.DataFrame(X_test_scaled, columns=X.columns)\n\nprint(\"Train shape:\", X_train_scaled.shape, \"Test shape:\", X_test_scaled.shape)"
     },
     {
      "task": "Tune an XGBoost classifier with GridSearchCV. Use F1.",
      "keys": [
       "GridSearchCV",
       "param_grid",
       "scoring"
      ],
      "sol": "# Hyperparameter tuning for XGBoost with GridSearchCV\n\n# class imbalance ratio: (#NRB / #RB)\npos_weight = (y_train == 0).sum() / (y_train == 1).sum()\nprint(\"scale_pos_weight =\", pos_weight)\n\nxgb_base = XGBClassifier(\n    random_state=42,\n    n_jobs=-1,\n    eval_metric='logloss',\n    tree_method='hist',\n    scale_pos_weight=pos_weight  # keep fixed during search\n)\n\nparam_grid = {\n    \"n_estimators\":    [200, 400],\n    \"max_depth\":       [3, 4],\n    \"learning_rate\":   [0.05, 0.1],\n    \"subsample\":       [0.8, 1.0],\n    \"colsample_bytree\":[0.8, 1.0],\n    \"reg_lambda\":      [1.0, 2.0]   # L2 regularization on weights\n}\n\n# We'll optimize for F1 because it balances precision and recall for RB (class 1)\ngrid = GridSearchCV(\n    estimator=xgb_base,\n    param_grid=param_grid,\n    scoring=\"f1\",         # metric to maximize\n    cv=3,                 # 5-fold cross-validation on the training set\n    verbose=1\n)\n\ngrid.fit(X_train, y_train)\n\nprint(\"Best params:\")\nprint(grid.best_params_)\nprint(\"Best cross-val F1:\", grid.best_score_)"
     },
     {
      "task": "Evaluate the best model on the test set.",
      "keys": [
       "best_estimator_",
       "predict"
      ],
      "sol": "# Train best XGBoost on full training set, evaluate on test set\n\nbest_xgb = grid.best_estimator_\nbest_xgb.fit(X_train, y_train)\n\ny_pred_xgb_best = best_xgb.predict(X_test)\n\nfig, ax = plt.subplots(1,1, figsize=(5,4))\nxgb_best_results = evaluate_model(\"XGBoost (Tuned)\", y_test, y_pred_xgb_best, ax=ax)\nplt.tight_layout()\nplt.show()\n\nprint(\"Summary of tuned model metrics:\")\nprint(pd.DataFrame([xgb_best_results]))"
     }
    ]
   }
  ]
 }
];
