/*
 * 2026 practical exam, "Introduction" level. Same format as practical-exam.js.
 * Questions and solution code: KAUST-Academy/Artificial-Intelligence-Courses, Labs/Exams/2026/Introduction (GPL-3.0).
 * The published notebooks have no saved outputs. The explanations (en, ar) are written for this site.
 * Step ids must not change: the ticks are saved by <question id>:<step id>.
 */
(function () {
const SRC = "https://colab.research.google.com/github/KAUST-Academy/Artificial-Intelligence-Courses/blob/main/Labs/Exams/2026/Introduction/";
const S = (id, title, task, code, en, ar, bonus) => ({ id, title, task, code, en, ar, bonus: !!bonus });
window.PRACTICAL_BANK["practical-exam"].questions.unshift(
{ id: "e26q1", year: 2026, short: "Q1 ML regression", title: "Q1 · Machine Learning — Regression", subtitle: "Predict food delivery time", colab: SRC + "Q1_Regression.ipynb",
  task: "## Task: Predict food delivery time\n\nYou have a food delivery dataset with features such as delivery distance, restaurant preparation time, traffic conditions and order details. Build a regression model that predicts the delivery time in minutes.\n\nYour target is the delivery time column. The code to download the file is given.",
  dataset: { id: "mohammad2012191/q1-ka-ai-2026" },
  steps: [
    S("read", "Read and inspect the data", "1. Read `Q1_data.csv` using `read_csv()`\n2. Inspect the first rows using `head()`\n3. Display the information using `info()`\n4. Show the statistics using `describe()`\n5. Plot the target distribution",
`import kagglehub
path = kagglehub.dataset_download("mohammad2012191/q1-ka-ai-2026")

import pandas as pd
import os
df = pd.read_csv(os.path.join(path, 'Q1_data.csv'))
df.head()

df.info()
df.describe()
df['Delivery_Time'].hist(bins=30)`,
"`info()` shows the column types and where values are missing. `describe()` helps you find impossible values. The histogram shows the shape of the target. The exam text writes `delivery_time`, but the solution uses the column name `Delivery_Time`, so check the real name with `df.columns`.",
"`info()` يعرض أنواع الأعمدة وأماكن القيم المفقودة، و`describe()` يساعدك تكتشف القيم غير المنطقية، والرسم يوضح توزيع الهدف. نص السؤال يكتب `delivery_time` لكن الحل يستخدم `Delivery_Time`، فتأكد من الاسم عن طريق `df.columns`."),
    S("drop-id", "Drop the ID column", "Drop the `Order_ID` column from the data.",
`df = df.drop('Order_ID', axis=1)`,
"`axis=1` means a **column**. An ID only names the order, so the model should not learn from it.",
"`axis=1` يعني **عمود**. رقم الطلب مجرد اسم للطلب، فلا نريد النموذج يتعلم منه."),
    S("missing", "Handle the missing values", "Handle missing values appropriately. (Hint in the exam: look closely at the columns with missing values.)",
`# Drop rows with missing target
df = df.dropna(subset=['Delivery_Time'])
# Fill missing values
df = df.fillna(df.median(numeric_only=True))
df = df.fillna(df.mode().iloc[0])`,
"This is the trap in the question: the **target** itself can be missing. Do not fill a missing target with a guess: **drop those rows**. Then fill number columns with the **median** and text columns with the **mode** (the most common value).",
"هنا الفخ في السؤال: **الهدف** نفسه قد يكون مفقودًا. لا تعبّئ الهدف بقيمة مخمّنة، بل **احذف هذه الصفوف**. بعدها عبّئ الأعمدة الرقمية **بالوسيط** والنصية **بالمنوال** (القيمة الأكثر تكرارًا)."),
    S("dups", "Remove the duplicates", "Check for duplicates and remove them if any exist.",
`df = df.drop_duplicates()`,
"`df.duplicated().sum()` counts the repeated rows first. Drop the ID **before** this step: with a unique ID, two equal orders would not look like duplicates.",
"استخدم `df.duplicated().sum()` أولًا لعدّ الصفوف المكررة. احذف رقم الطلب **قبل** هذه الخطوة، لأن وجود رقم مختلف لكل طلب يخفي التكرار."),
    S("encode", "Encode the categorical columns", "Encode categorical variables if needed. (Bonus if you use one-hot encoding.)",
`from sklearn.preprocessing import LabelEncoder
categorical_cols = df.select_dtypes("object").columns
for col in categorical_cols:
    le = LabelEncoder()
    df[col] = le.fit_transform(df[col])`,
"`LabelEncoder` gives every category a number. For the **bonus**, use one-hot encoding instead: `df = pd.get_dummies(df, drop_first=True)`. One-hot is the better choice when the categories have no order.",
"`LabelEncoder` يعطي كل فئة رقمًا. **للبونس** استخدم one-hot بدلًا منه: `df = pd.get_dummies(df, drop_first=True)`، وهو أفضل عندما لا يوجد ترتيب بين الفئات."),
    S("scale", "Scale the features", "Apply feature scaling for all features (use `StandardScaler`).",
`from sklearn.preprocessing import StandardScaler
scaler = StandardScaler()
X_cols = [col for col in df.columns if col != 'Delivery_Time']
df[X_cols] = scaler.fit_transform(df[X_cols])`,
"Scale the **features only**, not the target. This is the exam solution. It fits the scaler on all rows, before the split. The new slides teach a safer way: fit the scaler on the **training rows of each fold**, so nothing leaks from the validation rows.",
"نوحّد مقياس **الخصائص فقط** وليس الهدف. هذا هو حل الاختبار، وهو يحسب المقياس من كل الصفوف قبل التقسيم. السلايدات الجديدة تشرح طريقة أسلم: احسب المقياس من **صفوف التدريب في كل fold** حتى لا تتسرب معلومات من صفوف التحقق."),
    S("imbalance", "Check the target for imbalance", "Check for target imbalance and state if it is imbalanced or not. (Keep this cell empty if it is not needed.)",
`# Not applicable for regression`,
"Another trap. Imbalance is about **classes**. The target here is a number, so the correct answer is that this step is not needed.",
"فخ آخر: عدم التوازن يخص **الفئات**. الهدف هنا رقم، فالإجابة الصحيحة أن هذه الخطوة غير مطلوبة."),
    S("model", "Train with the correct split and MAE", "1. Split the data into features `X` and target `y`\n2. Use the correct split: **KFold** or **StratifiedKFold**\n3. Train a **RandomForest** model\n4. Evaluate using **MAE only**\n5. Print the average score across all folds",
`X = df.drop('Delivery_Time', axis=1)
y = df['Delivery_Time']

from sklearn.model_selection import KFold
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error
import numpy as np

kf = KFold(n_splits=5, shuffle=True, random_state=42)
model = RandomForestRegressor(random_state=42)
scores = []

for train_idx, val_idx in kf.split(X):
    X_train, X_val = X.iloc[train_idx], X.iloc[val_idx]
    y_train, y_val = y.iloc[train_idx], y.iloc[val_idx]
    model.fit(X_train, y_train)
    y_pred = model.predict(X_val)
    scores.append(mean_absolute_error(y_val, y_pred))

print(f'Average MAE: {np.mean(scores):.2f}')`,
"The target is a number, so use **KFold**. `StratifiedKFold` needs classes. Use the **Regressor**, not the Classifier. MAE is in minutes: an MAE of 5 means the model is wrong by 5 minutes on average.",
"الهدف رقم، لذلك نستخدم **KFold**، أما `StratifiedKFold` فيحتاج فئات. استخدم **Regressor** وليس Classifier. وحدة MAE هي الدقائق: إذا كان 5 فالنموذج يخطئ 5 دقائق في المتوسط."),
    S("plots", "Plot the importance and the predictions", "1. Plot the feature importance from your trained model\n2. Plot the histogram of the predicted delivery time",
`import matplotlib.pyplot as plt
plt.barh(X.columns, model.feature_importances_)
plt.xlabel('Importance')
plt.tight_layout()
plt.show()

y_pred = model.predict(X)
plt.hist(y_pred, bins=30)
plt.xlabel('Predicted Delivery Time')
plt.show()`,
"`feature_importances_` exists after `fit`. Here `model` is the one from the **last fold**.",
"`feature_importances_` تظهر بعد `fit`. المتغير `model` هنا هو نموذج **آخر fold**."),
    S("bonus", "Average two models", "Rewrite the KFold loop so that you train **2 different models** in each iteration, average their predictions, and calculate the MAE on the average. Use `RandomForestRegressor` and `CatBoostRegressor`.",
`from sklearn.ensemble import RandomForestRegressor
from catboost import CatBoostRegressor

kf = KFold(n_splits=5, shuffle=True, random_state=42)
model1 = RandomForestRegressor(random_state=42)
model2 = CatBoostRegressor(verbose=0, random_state=42)
scores = []

for train_idx, val_idx in kf.split(X):
    X_train, X_val = X.iloc[train_idx], X.iloc[val_idx]
    y_train, y_val = y.iloc[train_idx], y.iloc[val_idx]

    model1.fit(X_train, y_train)
    model2.fit(X_train, y_train)

    y_pred1 = model1.predict(X_val)
    y_pred2 = model2.predict(X_val)
    y_pred_avg = (y_pred1 + y_pred2) / 2

    scores.append(mean_absolute_error(y_val, y_pred_avg))

print(f'Average MAE (Ensemble): {np.mean(scores):.2f}')`,
"Average the **predictions**, not the two scores. When two models make different mistakes, part of the error cancels out. `verbose=0` stops CatBoost from printing every step.",
"احسب متوسط **التوقعات** وليس متوسط النتيجتين. إذا اختلفت أخطاء النموذجين يلغي بعضها بعضًا. `verbose=0` يمنع CatBoost من طباعة كل خطوة.", 1)
  ] },
{ id: "e26q2", year: 2026, short: "Q2 DL images", title: "Q2 · Deep Learning — Regression from images (PyTorch)", subtitle: "Predict age from face images", colab: SRC + "Q2_Pytorch.ipynb",
  task: "## Question 2: Predict age from face images\n\nYou have 2,000 images of faces. Build a regression model in PyTorch that predicts the age of a person from the image.\n\nThe code that loads the images and labels, and splits them into `X_train`, `X_test`, `y_train`, `y_test`, is given in the exam.",
  dataset: { id: "mohammad2012191/q2-ka-ai-2026" },
  steps: [
    S("tensors", "Convert to tensors", "Convert the numpy arrays (`X_train`, `X_test`, `y_train`, `y_test`) into PyTorch tensors.",
`import torch

X_train_tensor = torch.tensor(X_train, dtype=torch.float32)
X_test_tensor = torch.tensor(X_test, dtype=torch.float32)
y_train_tensor = torch.tensor(y_train, dtype=torch.float32)
y_test_tensor = torch.tensor(y_test, dtype=torch.float32)`,
"The age is also `float32`, because this is **regression**. For classification with `CrossEntropyLoss` the labels would be `torch.long`.",
"العمر أيضًا `float32` لأن المسألة **انحدار**. في التصنيف مع `CrossEntropyLoss` تكون التسميات `torch.long`."),
    S("loaders", "Datasets and loaders", "1. Create `train_dataset` and `test_dataset` with `TensorDataset`\n2. Create `train_loader` and `test_loader` with a batch size of 32",
`from torch.utils.data import TensorDataset
train_dataset = TensorDataset(X_train_tensor, y_train_tensor)
test_dataset = TensorDataset(X_test_tensor, y_test_tensor)

from torch.utils.data import DataLoader
train_loader = DataLoader(train_dataset, batch_size=32, shuffle=True)
test_loader = DataLoader(test_dataset, batch_size=32, shuffle=False)`,
"Shuffle the **training** data only. The test order does not change the score.",
"نخلط بيانات **التدريب** فقط، لأن ترتيب بيانات الاختبار لا يغيّر النتيجة."),
    S("inspect", "Inspect a batch and show images", "1. Print the shape of one batch\n2. Display a few images with matplotlib",
`images, labels = next(iter(train_loader))
print(f"Batch images shape: {images.shape}")
print(f"Batch labels shape: {labels.shape}")

import matplotlib.pyplot as plt

plt.figure(figsize=(10, 5))
for i in range(4):
    plt.subplot(1, 4, i+1)
    img = images[i].permute(1, 2, 0).numpy()
    plt.imshow(img)
    plt.title(f"Age: {labels[i].item():.0f}")
    plt.axis("off")
plt.show()`,
"PyTorch stores images as (channels, height, width), but matplotlib needs (height, width, channels). `permute(1, 2, 0)` changes the order. The printed shape also gives you the image size for the next step.",
"PyTorch يخزن الصورة (قنوات، ارتفاع، عرض)، لكن matplotlib يحتاج (ارتفاع، عرض، قنوات)، و`permute(1, 2, 0)` يغيّر الترتيب. والشكل المطبوع يعطيك حجم الصورة للخطوة القادمة."),
    S("model", "Model with 4 linear layers", "Create a model class with **4 linear layers**.",
`import torch.nn as nn

class AgeModel(nn.Module):
    def __init__(self, input_dim, hidden_dim, output_dim):
        super(AgeModel, self).__init__()
        self.layer1 = nn.Linear(input_dim, hidden_dim)
        self.layer2 = nn.Linear(hidden_dim, hidden_dim)
        self.layer3 = nn.Linear(hidden_dim, hidden_dim)
        self.layer4 = nn.Linear(hidden_dim, output_dim)
        self.relu = nn.ReLU()

    def forward(self, x):
        x = self.relu(self.layer1(x))
        x = self.relu(self.layer2(x))
        x = self.relu(self.layer3(x))
        x = self.layer4(x)
        return x.squeeze()`,
"ReLU goes between the layers. The **last layer has no activation**, because the age is a free number. `squeeze()` changes the output from (32, 1) to (32), the same shape as the labels. Without it, `MSELoss` can compare the wrong pairs.",
"نضع ReLU بين الطبقات، و**الطبقة الأخيرة بدون دالة تنشيط** لأن العمر رقم. `squeeze()` يحوّل الناتج من (32, 1) إلى (32) ليطابق شكل التسميات، وبدونه قد يقارن `MSELoss` القيم بشكل خاطئ."),
    S("train", "Training loop", "Create a training loop function.",
`def train_one_epoch(model, optimizer, criterion, train_loader, device):
    model.train()
    running_loss = 0.0

    for X_batch, y_batch in train_loader:
        X_batch = X_batch.view(X_batch.size(0), -1).to(device)
        y_batch = y_batch.to(device)

        # Forward pass
        outputs = model(X_batch)
        loss = criterion(outputs, y_batch)

        # Backward pass & optimization
        optimizer.zero_grad()   # Clear previous gradients
        loss.backward()         # Compute gradients
        optimizer.step()        # Update model parameters

        running_loss += loss.item()

    return running_loss / len(train_loader)`,
"Learn this order: forward, loss, `zero_grad`, `backward`, `step`. `view(size, -1)` flattens each image into one long row, because a linear layer needs a flat input.",
"احفظ الترتيب: forward ثم loss ثم `zero_grad` ثم `backward` ثم `step`. و`view(size, -1)` يفرد كل صورة في صف واحد لأن الطبقة الخطية تحتاج مدخلًا مسطحًا."),
    S("valid", "Validation loop", "Create a validation loop function.",
`def validate(model, criterion, test_loader, device):
    model.eval()
    running_loss = 0.0

    with torch.no_grad():
        for X_batch, y_batch in test_loader:
            X_batch = X_batch.view(X_batch.size(0), -1).to(device)
            y_batch = y_batch.to(device)

            outputs = model(X_batch)
            loss = criterion(outputs, y_batch)
            running_loss += loss.item()

    return running_loss / len(test_loader)`,
"The same loop, without learning: `model.eval()`, `torch.no_grad()`, and no `backward` or `step`.",
"نفس الحلقة لكن بدون تعلم: `model.eval()` و`torch.no_grad()` ولا يوجد `backward` أو `step`."),
    S("setup", "Device, model, loss and optimizer", "Define the device, model, loss function and optimizer.",
`device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

input_dim = 36 * 36 * 3
hidden_dim = 128
output_dim = 1

model = AgeModel(input_dim, hidden_dim, output_dim).to(device)

num_epochs = 20
learning_rate = 0.001

criterion = nn.MSELoss()
optimizer = torch.optim.AdamW(model.parameters(), learning_rate)`,
"The input size is height × width × channels = 36 × 36 × 3 = 3,888. The output is **one** number, and the loss is **MSE**, because this is regression.",
"حجم المدخل = الارتفاع × العرض × القنوات = 36 × 36 × 3 = 3,888. الناتج رقم **واحد** والخسارة **MSE** لأنها مسألة انحدار."),
    S("run", "Train for 20 epochs", "Start training for **20 epochs** and track the training and validation losses.",
`train_losses = []
val_losses = []

print('Starting Training...')
for epoch in range(num_epochs):
    train_loss = train_one_epoch(model, optimizer, criterion, train_loader, device)
    val_loss = validate(model, criterion, test_loader, device)

    train_losses.append(train_loss)
    val_losses.append(val_loss)

    print(f'Epoch [{epoch+1}/{num_epochs}], Train Loss: {train_loss:.4f}, Val Loss: {val_loss:.4f}')

print('Training Complete!')`,
"Save both losses in lists: the next step needs them for the plot.",
"احفظ الخسارتين في قائمتين لأن الخطوة القادمة تحتاجهما للرسم."),
    S("plot", "Plot the losses", "Plot the training and validation loss over the epochs.",
`plt.plot(train_losses, label='Train Loss')
plt.plot(val_losses, label='Validation Loss')
plt.title('Loss over Epochs')
plt.xlabel('Epoch')
plt.ylabel('Loss')
plt.legend()
plt.show()`,
"If the training loss keeps falling while the validation loss rises, the model is overfitting.",
"إذا استمرت خسارة التدريب في النزول وارتفعت خسارة التحقق فالنموذج يعاني من overfitting."),
    S("bonus", "Show predictions on the images", "Plot some predictions with their images (predicted age and real age).",
`model.eval()
images, labels = next(iter(test_loader))
images = images.to(device)
with torch.no_grad():
    preds = model(images.view(images.size(0), -1))

plt.figure(figsize=(10, 5))
for i in range(4):
    plt.subplot(1, 4, i+1)
    img = images[i].cpu().permute(1, 2, 0).numpy()
    plt.imshow(img)
    plt.title(f"Real: {labels[i].item():.0f}\\nPred: {preds[i].item():.0f}")
    plt.axis("off")
plt.show()`,
"Flatten the images for the model, but keep the original shape for the plot. `.cpu()` is needed before `.numpy()` when you use a GPU.",
"افرد الصور للنموذج، واحتفظ بشكلها الأصلي للرسم. تحتاج `.cpu()` قبل `.numpy()` عند استخدام GPU.", 1)
  ] },
{ id: "e26q3", year: 2026, short: "Q3 ML classification", title: "Q3 · Machine Learning — Classification", subtitle: "Predict credit default and find the golden feature", colab: SRC + "Q3_Classification.ipynb",
  task: "## Question 3: Anonymized data. Can you find the golden feature?\n\nThe column names are hidden to protect the customers (for example `P_2`, `D_39`, `B_1`). Build a classification model that predicts credit default: 0 = no default, 1 = default. Then find the **golden feature**, the strongest predictor in the data.\n\nYour target is the column `Target`.",
  dataset: { id: "mohammad2012191/q3-ka-ai-2026" },
  steps: [
    S("read", "Read and inspect the data", "1. Read `Q3_data.csv` using `read_csv()`\n2. Inspect it with `head()`, `info()` and `describe()`\n3. Plot the target distribution",
`import kagglehub
path = kagglehub.dataset_download("mohammad2012191/q3-ka-ai-2026")

import os
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

df = pd.read_csv(os.path.join(path, 'Q3_data.csv'))
df.head()
df.info()
df.describe()

df['Target'].value_counts().plot(kind='bar')
plt.title('Target Distribution (0: No Default, 1: Default)')
plt.xlabel('Target')
plt.ylabel('Count')
plt.show()`,
"Use a **bar** chart for classes and a histogram for numbers. `import os` is missing in the published solution; it is added here because the code needs it.",
"استخدم رسم **الأعمدة** للفئات والهيستوجرام للأرقام. سطر `import os` ناقص في الحل المنشور، وأضفناه هنا لأن الكود يحتاجه."),
    S("missing", "Handle the missing values", "Handle missing values appropriately.",
`print(df.isnull().sum())
df = df.fillna(df.median())`,
"The median is a safe choice for numbers, because outliers do not move it much. If the table has text columns, use `df.median(numeric_only=True)`, then the mode for the text.",
"الوسيط اختيار آمن للأرقام لأن القيم الشاذة لا تؤثر فيه كثيرًا. إذا كان في الجدول أعمدة نصية استخدم `df.median(numeric_only=True)` ثم المنوال للنصوص."),
    S("dups", "Remove the duplicates", "Check for duplicates and remove them if any exist.",
`print(f'Duplicates: {df.duplicated().sum()}')
df = df.drop_duplicates()`,
"Print the count first, so your answer shows that you checked.",
"اطبع العدد أولًا حتى يظهر في إجابتك أنك تحققت."),
    S("encode", "Encode the categorical columns", "Encode categorical variables if needed.",
`from sklearn.preprocessing import LabelEncoder

categorical_cols = df.select_dtypes(include=['object']).columns
if len(categorical_cols) > 0:
    le = LabelEncoder()
    for col in categorical_cols:
        df[col] = le.fit_transform(df[col].astype(str))
    print(f'Encoded columns: {list(categorical_cols)}')`,
"The `if` makes the code safe when there are no text columns. \"If needed\" in the question means: check first.",
"جملة `if` تجعل الكود آمنًا إذا لم توجد أعمدة نصية. عبارة \"if needed\" في السؤال تعني: تحقق أولًا."),
    S("scale", "Scale the features", "Apply feature scaling to the numerical features (use `StandardScaler`).",
`from sklearn.preprocessing import StandardScaler

scaler = StandardScaler()
X_cols = df.drop(columns=['Target']).columns
df[X_cols] = scaler.fit_transform(df[X_cols])`,
"Leave `Target` out: it must stay 0 and 1. As in Q1, the new slides prefer fitting the scaler inside each fold, on the training rows only.",
"لا تدخل `Target` لأنه يجب أن يبقى 0 و1. وكما في السؤال الأول، تفضّل السلايدات الجديدة حساب المقياس داخل كل fold من صفوف التدريب فقط."),
    S("imbalance", "Check the target for imbalance", "Check for target imbalance and state if it is imbalanced or not.",
`df['Target'].value_counts()
# there is imbalance`,
"Write the comment, because the question asks you to **state** the result. The solution says there is imbalance. This decides the split and the metric in the next step.",
"اكتب التعليق لأن السؤال يطلب منك **ذكر** النتيجة. الحل يقول إن البيانات غير متوازنة، وهذا يحدد طريقة التقسيم والمقياس في الخطوة القادمة."),
    S("model", "Train with the correct split and metric", "1. Split the data into features `X` and target `y`\n2. Use the correct split: **KFold** or **StratifiedKFold**\n3. Train a **CatBoostClassifier**\n4. Use the appropriate metric only (accuracy or F1)\n5. Print the average score across all folds",
`X = df.drop(columns=['Target'])
y = df['Target']

from sklearn.model_selection import StratifiedKFold
from catboost import CatBoostClassifier
from sklearn.metrics import f1_score

skf = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
model = CatBoostClassifier(n_estimators=100, random_state=42)

f1 = []

for train_idx, val_idx in skf.split(X, y):
    X_train, X_val = X.iloc[train_idx], X.iloc[val_idx]
    y_train, y_val = y.iloc[train_idx], y.iloc[val_idx]

    model.fit(X_train, y_train)
    preds = model.predict(X_val)
    f1.append(f1_score(y_val, preds))

print(f'F1: {np.mean(f1):.4f}')`,
"The classes are imbalanced, so use **StratifiedKFold** and **F1**. Accuracy can look high even when the model misses the rare class. Note `skf.split(X, y)`: the stratified version needs `y`.",
"الفئات غير متوازنة، لذلك نستخدم **StratifiedKFold** و**F1**. قد تبدو الدقة عالية حتى لو فشل النموذج في الفئة النادرة. لاحظ `skf.split(X, y)`: التقسيم الطبقي يحتاج `y`."),
    S("golden", "Find the golden feature", "1. Plot the feature importance from your trained model\n2. Print the name of the most important feature",
`importances = model.feature_importances_
feat_importances = pd.Series(importances, index=X.columns).sort_values(ascending=False)

plt.figure(figsize=(10, 6))
feat_importances[:10].plot(kind='barh')
plt.gca().invert_yaxis()
plt.title('Top 10 Feature Importances')
plt.xlabel('Importance')
plt.show()

golden_feature = feat_importances.index[0]
print(f'The Golden Feature is: {golden_feature}')
print(f'Importance: {feat_importances.iloc[0]:.4f}')`,
"Put the importances in a `Series` with the column names, and sort from high to low. The first one is the golden feature.",
"ضع الأهمية في `Series` مع أسماء الأعمدة ورتّبها من الأعلى للأقل، والأول هو الـ golden feature."),
    S("bonus", "Retrain with the golden feature only", "1. Create a new `X` with only the golden feature\n2. Run the same loop with this single feature\n3. Print and compare the score with the full model",
`# Retrain with only the golden feature
X_golden = X[[golden_feature]]

golden_scores = []
for train_idx, val_idx in skf.split(X_golden, y):
    X_train, X_val = X_golden.iloc[train_idx], X_golden.iloc[val_idx]
    y_train, y_val = y.iloc[train_idx], y.iloc[val_idx]

    model.fit(X_train, y_train)
    preds = model.predict(X_val)
    golden_scores.append(f1_score(y_val, preds))

print(f'F1 with ONLY {golden_feature}: {np.mean(golden_scores):.4f}')
print(f'Full model F1: {np.mean(f1):.4f}')
print(f'Difference: {np.mean(f1) - np.mean(golden_scores):.4f}')`,
"Use **double** brackets, `X[[golden_feature]]`, to keep a table and not a single column. The exam text says \"accuracy\", but the solution compares **F1**. The published code calls it accuracy; the names are corrected here.",
"استخدم قوسين `X[[golden_feature]]` ليبقى جدولًا وليس عمودًا منفردًا. نص السؤال يقول \"accuracy\" لكن الحل يقارن **F1**. الكود المنشور يسميها accuracy، وصححنا الأسماء هنا.", 1)
  ] });
})();
