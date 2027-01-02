/*
 * The study plan. Edit this file to change videos, notes or the order of the days.
 * Theory comes first and the labs come after it, because the practical part counts for much less.
 *
 * Lesson: [id, title, video, notes, "optional"]
 *   video  { yt:"YouTube id", d:"9:05" }            plays inside the site
 *          { dl:"lesson path", d:"10 min" }         opens on DeepLearning.AI (sign-in needed there)
 *          null                                     notes only
 *   notes  "ml:5-6"    = Samar's notes, pages 5 and 6    (pictures in notes/ml/)
 *          "d1:31"     = KAUST slides, Day 1, page 31    (pictures in notes/d1/ to notes/d4/)
 *          Several parts can be joined with a space: "ml:48 d1:31"
 *   "optional" lessons do not count in the progress. Leave the word out for normal lessons.
 *
 * The TensorFlow parts of Samar's notes (pages 31, 32 and the top of 35) are not lessons here.
 */
window.PLAN = {
  exam: "2027-01-14",
  // The one-time message. To show a new message later: change "id" and the texts. "lessons" = the new lessons (they also get a "New" label).
  news: {
    id: "2027-01-02", date: "2027-01-02",
    lessons: ["w1", "w2", "w3", "w4", "w5", "w6", "w7", "w8", "w9", "w10", "w11", "w12", "w13", "w14", "w15", "w16", "w17"],
    changed: [
      ["Squared error for classification", "The old slides said not to use it. The new slides say you can use it on probabilities (the Brier score), but log loss punishes confident mistakes much more."],
      ["F1 baseline", "Compare your F1-score with \"always predict positive\" too, not only with the majority class."],
      ["Splitting the data", "Do not shuffle when the time order matters. Keep all the rows of one person in the same part."],
      ["SVM", "The new slides keep one page only. The details are still here as an optional lesson, because past exams asked about them."]
    ]
  },
  study: [
    { id: "u1", title: "Machine learning basics and linear regression", topics: ["intro"], labs: [], lessons: [
      ["y3", "What is machine learning?", { yt: "XtlwSmJfUs4", d: "5:28" }, "ml:3"],
      ["y4", "Supervised learning, part 1", { yt: "sca5rQ9x1cA", d: "6:57" }, "ml:4"],
      ["y5", "Supervised learning, part 2", { yt: "hh6gE0LxfO8", d: "7:17" }, "ml:4"],
      ["y6", "Unsupervised learning, part 1", { yt: "gG_wI_uGfIE", d: "8:54" }, "ml:5"],
      ["y7", "Unsupervised learning, part 2", { yt: "_0bhZBqtCCs", d: "3:40" }, "ml:5"],
      ["n18", "Reinforcement learning and the three pillars", null, "ml:5"],
      ["y9", "Linear regression model, part 1", { yt: "dLc-lfEEYss", d: "10:27" }, "ml:6"],
      ["y10", "Linear regression model, part 2", { yt: "KWULpBYzIYk", d: "6:44" }, "ml:6"],
      ["y11", "Cost function formula", { yt: "CFN5zHzEuGY", d: "9:05" }, "ml:7"],
      ["y12", "Cost function intuition", { yt: "peNRqkfukYY", d: "15:47" }, "ml:8", "optional"],
      ["y13", "Visualizing the cost function", { yt: "bFNz2u0hl9E", d: "8:34" }, "ml:8", "optional"],
      ["y14", "Visualization examples", { yt: "L5INhX5cbWU", d: "6:01" }, "ml:8", "optional"]
    ] },
    { id: "u2", title: "Gradient descent", topics: ["pillars"], labs: [], lessons: [
      ["y15", "Gradient descent", { yt: "WtlvKq_zxPI", d: "8:04" }, "ml:9"],
      ["y16", "Implementing gradient descent", { yt: "w_2vCijLiiM", d: "10:00" }, "ml:9"],
      ["y17", "Gradient descent intuition", { yt: "PKm61nrqpCA", d: "7:02" }, "ml:10"],
      ["y18", "Learning rate", { yt: "k0h8emRAAHE", d: "9:04" }, "ml:10"],
      ["y19", "Gradient descent for linear regression", { yt: "RGL_XUjPkGo", d: "6:37" }, "ml:10"],
      ["y20", "Running gradient descent, and batch types", { yt: "tHDDbqYfflM", d: "5:49" }, "ml:11"]
    ] },
    { id: "u3", title: "Many features and data preparation", topics: ["linear", "prep"], more: "nt-u3", labs: [], lessons: [
      ["y21", "Multiple features", { yt: "jXg0vU0y1ak", d: "9:52" }, "ml:12"],
      ["y22", "Vectorization, part 1", { yt: "U6zuBcmLxSg", d: "6:55" }, "ml:12"],
      ["y23", "Vectorization, part 2", { yt: "uvTL1N02f04", d: "6:53" }, "ml:13"],
      ["y24", "Gradient descent for multiple regression", { yt: "YjpCQof9tI8", d: "7:46" }, "ml:13"],
      ["n1", "The normal equation", null, "ml:13"],
      ["y25", "Feature scaling, part 1", { yt: "YVtP5UGdgXg", d: "6:35" }, "ml:14"],
      ["y26", "Feature scaling, part 2", { yt: "gmJqLGrUscg", d: "7:35" }, "ml:14"],
      ["y27", "Checking gradient descent for convergence", { yt: "5g4H5_gsTpU", d: "5:40" }, "ml:14", "optional"],
      ["y28", "Choosing the learning rate", { yt: "P_9hNBVRldM", d: "6:07" }, "ml:15"],
      ["w1", "Split first: avoid data leakage", null, "ml:15 d1:64"],
      ["n2", "Preparing the data: EDA, missing values, encoding", null, "ml:16"],
      ["y29", "Feature engineering", { yt: "ecOdZlY9jsQ", d: "3:05" }, "ml:16"],
      ["y30", "Polynomial regression", { yt: "IFkRKJ5iBDE", d: "5:52" }, "ml:17", "optional"]
    ] },
    { id: "u5", title: "Logistic regression", topics: ["losses", "logistic"], more: "nt-u5", labs: [], lessons: [
      ["y31", "Why we need classification", { yt: "p-ltr1C7u2o", d: "9:48" }, "ml:18"],
      ["y32", "Logistic regression", { yt: "xuTiAW0OR40", d: "9:49" }, "ml:18"],
      ["y33", "Decision boundary", { yt: "0az8RjxLLPQ", d: "10:43" }, "ml:19"],
      ["y34", "Cost function for logistic regression", { yt: "vq4Ie5xWhww", d: "12:00" }, "ml:20"],
      ["w2", "Squared error or log loss? The Brier score", null, "ml:20 d2:11"],
      ["y35", "Simplified cost function", { yt: "YkTcK_LXAxw", d: "5:45" }, "ml:21"],
      ["y36", "Gradient descent for logistic regression", { yt: "6SZUnXEHCns", d: "6:32" }, "ml:21"]
    ] },
    { id: "u6", title: "Overfitting, regularization and metrics", topics: ["challenges", "fit", "split", "metrics", "mitigation", "regularization"], more: "nt-u6", labs: [], lessons: [
      ["n3", "What can go wrong with the data", null, "ml:22"],
      ["y37", "The problem of overfitting", { yt: "8upNQi-40Q8", d: "11:53" }, "ml:23"],
      ["y38", "Addressing overfitting", { yt: "1kgcON0Eauc", d: "8:16" }, "ml:24"],
      ["y39", "Cost function with regularization", { yt: "NIiZZY7nlfU", d: "9:04" }, "ml:25"],
      ["y40", "Regularized linear regression", { yt: "jhrrw8Iuus0", d: "8:53" }, "ml:25"],
      ["y41", "Regularized logistic regression", { yt: "NhZXRzH2y-E", d: "5:33" }, "ml:26", "optional"],
      ["n19", "Ridge (L2) and Lasso (L1)", null, "ml:26"],
      ["e1", "Evaluating a model", { dl: "nu630/evaluating-a-model", d: "10 min" }, "ml:47"],
      ["e2", "Validation sets and K-Fold", { dl: "tlr9s/model-selection-and-training-cross-validation-test-sets", d: "13 min" }, "ml:47-48"],
      ["w3", "When to keep the order or the groups", null, "ml:48 d1:31"],
      ["w4", "From K-Fold to a final score, and stratified K-Fold", null, "ml:49 d1:35 d1:37"],
      ["e3", "Diagnosing bias and variance", { dl: "y39ou/diagnosing-bias-and-variance" }, "ml:49"],
      ["e4", "Baseline performance", { dl: "b0n9x/establishing-a-baseline-level-of-performance" }, "ml:50"],
      ["w5", "Is an F1-score of 40% good? Dummy baselines", null, "ml:50 d1:51-53"],
      ["n4", "Loss, metrics, MAE and MSE", null, "ml:53"],
      ["e5", "Accuracy fails on skewed data", { dl: "d30b0/error-metrics-for-skewed-datasets" }, "ml:54"],
      ["e6", "Precision and recall", { dl: "azi4u/trading-off-precision-and-recall" }, "ml:54-55"]
    ] },
    { id: "u7", title: "SVM, k-NN, trees and ensembles", topics: ["knn", "svm", "trees"], more: "nt-u7", labs: [], lessons: [
      ["n7", "k-nearest neighbours", null, "ml:60"],
      ["n6", "Support vector machines", null, "ml:61 d2:54"],
      ["n6b", "SVM in detail (not in the new slides)", null, "ml:61-62", "optional"],
      ["t1", "Decision tree model", { dl: "jxmy0/decision-tree-model", d: "7 min" }, "ml:56"],
      ["t2", "How a tree learns", { dl: "bu7x1/learning-process", d: "11 min" }, "ml:56"],
      ["t3", "Measuring purity", { dl: "aw68s/measuring-purity" }, "ml:56"],
      ["t4", "Choosing a split: information gain", { dl: "ldh8i/choosing-a-split%3A-information-gain" }, "ml:56-57"],
      ["w6", "Comparing two splits with numbers", null, "ml:56 d2:59"],
      ["t6", "Sampling with replacement", { dl: "v99dp/sampling-with-replacement" }, "ml:58"],
      ["t7", "Random forest", { dl: "byr43/random-forest-algorithm" }, "ml:58"],
      ["t8", "Boosting and XGBoost", { dl: "fvguk/xgboost" }, "ml:59"],
      ["w7", "One gradient boosting step by hand", null, "ml:59 d2:66-67"],
      ["t9", "When to use trees", { dl: "zkwq1/when-to-use-decision-trees" }, "ml:60"]
    ] },
    { id: "u8", title: "Neural networks", topics: ["dl-intro", "neuron", "activation"], labs: [], lessons: [
      ["n8", "What is deep learning, and why now?", null, "ml:28-29"],
      ["c2", "Neurons and brains", { yt: "cd_KQbf-j_w", d: "10:52" }, "ml:28"],
      ["c3", "Demand prediction", { yt: "hRaXolnvhvk", d: "16:23" }, "ml:29"],
      ["c4", "Recognizing images", { yt: "O6gVUdIP0jk", d: "6:36" }, "ml:30"],
      ["c5", "Neural network layer", { yt: "PTmaWUe-_PY", d: "9:50" }, "ml:30"],
      ["c6", "More complex networks", { yt: "U3_08R1rXVQ", d: "8:10" }, "ml:30"],
      ["c7", "Forward propagation", { yt: "ojd42PdpPcc", d: "5:24" }, "ml:31"],
      ["n20", "A full layer at once: vectorization", null, "ml:33"],
      ["a2", "Alternatives to the sigmoid", { dl: "cgi5x/alternatives-to-the-sigmoid-activation" }, "ml:36"],
      ["a3", "Choosing activation functions", { dl: "v1drv/choosing-activation-functions" }, "ml:37"],
      ["a1", "Why we need activation functions", { dl: "zoezq/why-do-we-need-activation-functions%3F" }, "ml:37"],
      ["a4", "Multiclass classification", { dl: "dtb0z/multiclass" }, "ml:37"],
      ["a5", "Softmax", { dl: "wects/softmax" }, "ml:38"]
    ] },
    { id: "u9", title: "Training and optimizers", topics: ["training", "optimizers", "design"], more: "nt-u9", labs: [], lessons: [
      ["n9", "Training a network, step by step", null, "ml:35"],
      ["n10", "Batches, epochs and shuffling", null, "ml:36"],
      ["b1", "Backpropagation: computation graph", { dl: "vu8v5/computation-graph" }, "ml:42-43"],
      ["w8", "Backpropagation through two layers", null, "ml:44 d3:32-33"],
      ["w9", "Vanishing gradients: why ReLU is the default", null, "ml:45 d3:34"],
      ["n11", "Momentum, AdaGrad and RMSProp", null, "ml:39 d3:47"],
      ["b3", "Adam", { dl: "qj0t1/advanced-optimization" }, "ml:40"],
      ["n12", "AdamW and the final choice", null, "ml:40"],
      ["w10", "Initialization, early stopping and dropout", null, "ml:41 d3:58"],
      ["b4", "Other layer types", { dl: "i5cjn/additional-layer-types" }, "ml:41"],
      ["w11", "Limits of deep learning", null, "ml:42 d3:61"]
    ] },
    { id: "u12", title: "Unsupervised learning", topics: ["kmeans", "pca", "tsne", "autoencoders"], more: "nt-u12", labs: [], lessons: [
      ["k1", "What is clustering?", { dl: "ci95w/what-is-clustering%3F" }, "ml:64"],
      ["k2", "K-Means intuition", { dl: "o2aux/k-means-intuition" }, "ml:64"],
      ["k3", "K-Means algorithm", { dl: "q7dml/k-means-algorithm" }, "ml:64"],
      ["k4", "K-Means: starting points", { dl: "l4amj/initializing-k-means" }, "ml:65"],
      ["k5", "Choosing the number of clusters, and limits", { dl: "lsn7t/choosing-the-number-of-clusters" }, "ml:65-66"],
      ["w12", "Scale the features before clustering", null, "ml:65 d4:11"],
      ["w13", "Hierarchical clustering and linkage", null, "ml:66-67 d4:15-16"],
      ["w14", "DBSCAN: clusters by density", null, "ml:67 d4:17"],
      ["k6", "PCA: reducing the features", { dl: "mrb11/reducing-the-number-of-features" }, "ml:70"],
      ["k7", "PCA algorithm", { dl: "v5927/pca-algorithm" }, "ml:70"],
      ["k8", "PCA for pictures and compression", { dl: "hzouu/pca-and-data-visualization" }, "ml:71"],
      ["n14", "t-SNE", null, "ml:71"],
      ["w15", "How t-SNE works, and how to read it", null, "ml:72 d4:31 d4:33"],
      ["n15", "Autoencoders", null, "ml:73"],
      ["w16", "Variational autoencoder (VAE)", null, "ml:73 d4:38"],
      ["w17", "Which method when?", null, "ml:74 d4:41"],
      ["x1", "Course-only topics: ML projects and anomaly detection", null, "ml:51-53 ml:68-69", "optional"]
    ] },
    { id: "u4", title: "Labs 1: pandas and scikit-learn", topics: ["numpy", "python"], labs: ["sk", "eda", "reg", "bin", "multi"], lessons: [
      ["v1", "Pandas in 30 minutes", { yt: "EXIgjIBu4EU", d: "30:36" }, "", "optional"],
      ["v2", "Scikit-learn full crash course", { yt: "SIEaLBXr0rk", d: "1:33:56" }, "", "optional"]
    ] },
    { id: "u10", title: "Labs 2: PyTorch, images and clustering", topics: ["tensors", "training-code"], labs: ["torch", "tab", "img", "uns"], lessons: [
      ["v3", "PyTorch crash course", { yt: "uq7sbUlIDR8", d: "32:30" }, "", "optional"]
    ] },
    { id: "u13", title: "KAUST exercises, Days 1 to 4", topics: [], labs: ["xpoke", "xmush", "xdiam", "xcifar"], lessons: [] }
  ],
  // sheets = review sheet pages in Samar's notes. sums = KAUST slides (d1 to d4) and day summaries (s1 to s4)
  revision: [
    { id: "r1", title: "Regression and classification", units: ["u1", "u2", "u3", "u5"], sheets: [11, 17, 26], sums: ["d1", "d2", "s1", "s2"], practical: [] },
    { id: "r2", title: "Overfitting, regularization and metrics", units: ["u6"], sheets: [26, 55], sums: ["d1", "s1"], practical: [] },
    { id: "r3", title: "SVM, trees and unsupervised learning", units: ["u7", "u12"], sheets: [62, 74], sums: ["d2", "d4", "s2", "s4"], practical: [] },
    { id: "r4", title: "Deep learning", units: ["u8", "u9"], sheets: [34, 46], sums: ["d3", "s3"], practical: [] },
    { id: "r5", title: "Practical: the 2026 and 2024 exams, labs and exercises", units: ["u4", "u10", "u13"], sheets: [], sums: [], practical: ["e26q1", "e26q2", "e26q3", "q1", "q2", "q3"] }
  ],
  noteNames: { ml: "Samar's notes", d1: "KAUST slides, Day 1", d2: "KAUST slides, Day 2", d3: "KAUST slides, Day 3", d4: "KAUST slides, Day 4", s1: "Summary, Day 1", s2: "Summary, Day 2", s3: "Summary, Day 3", s4: "Summary, Day 4" },
  sumPages: { d1: 69, d2: 70, d3: 63, d4: 42, s1: 6, s2: 8, s3: 5, s4: 6 }
};
