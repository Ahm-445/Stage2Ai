/*
 * The study plan. Edit this file to change videos, notes or the order of the days.
 * Theory comes first and the labs come after it, because the practical part counts for much less.
 *
 * Lesson: [id, title, video, notes, "optional"]
 *   video  { yt:"YouTube id", d:"9:05" }            plays inside the site
 *          { dl:"lesson path", d:"10 min" }         opens on DeepLearning.AI (sign-in needed there)
 *          null                                     notes only
 *   notes  "ml:5-6"    = ModfiyLec, pages 5 and 6         (pictures in notes/ml/)
 *          Several parts can be joined with a space: "ml:46-47 ml:60-61"
 *   "optional" lessons do not count in the progress. Leave the word out for normal lessons.
 *
 * ModfiyLec pages 29, 30 and 37 are not used here: they are TensorFlow code.
 */
window.PLAN = {
  exam: "2027-01-14",
  study: [
    { id: "u1", title: "Machine learning basics and linear regression", topics: ["intro"], labs: [], lessons: [
      ["y3", "What is machine learning?", { yt: "XtlwSmJfUs4", d: "5:28" }, "ml:3"],
      ["y4", "Supervised learning, part 1", { yt: "sca5rQ9x1cA", d: "6:57" }, "ml:3"],
      ["y5", "Supervised learning, part 2", { yt: "hh6gE0LxfO8", d: "7:17" }, "ml:3"],
      ["y6", "Unsupervised learning, part 1", { yt: "gG_wI_uGfIE", d: "8:54" }, "ml:4"],
      ["y7", "Unsupervised learning, part 2", { yt: "_0bhZBqtCCs", d: "3:40" }, "ml:4"],
      ["n18", "Reinforcement learning and the three pillars", null, "ml:4"],
      ["y9", "Linear regression model, part 1", { yt: "dLc-lfEEYss", d: "10:27" }, "ml:5"],
      ["y10", "Linear regression model, part 2", { yt: "KWULpBYzIYk", d: "6:44" }, "ml:5"],
      ["y11", "Cost function formula", { yt: "CFN5zHzEuGY", d: "9:05" }, "ml:6"],
      ["y12", "Cost function intuition", { yt: "peNRqkfukYY", d: "15:47" }, "ml:7", "optional"],
      ["y13", "Visualizing the cost function", { yt: "bFNz2u0hl9E", d: "8:34" }, "ml:7", "optional"],
      ["y14", "Visualization examples", { yt: "L5INhX5cbWU", d: "6:01" }, "ml:7", "optional"]
    ] },
    { id: "u2", title: "Gradient descent", topics: ["pillars"], labs: [], lessons: [
      ["y15", "Gradient descent", { yt: "WtlvKq_zxPI", d: "8:04" }, "ml:8"],
      ["y16", "Implementing gradient descent", { yt: "w_2vCijLiiM", d: "10:00" }, "ml:8"],
      ["y17", "Gradient descent intuition", { yt: "PKm61nrqpCA", d: "7:02" }, "ml:9"],
      ["y18", "Learning rate", { yt: "k0h8emRAAHE", d: "9:04" }, "ml:9"],
      ["y19", "Gradient descent for linear regression", { yt: "RGL_XUjPkGo", d: "6:37" }, "ml:9"],
      ["y20", "Running gradient descent, and batch types", { yt: "tHDDbqYfflM", d: "5:49" }, "ml:10"]
    ] },
    { id: "u3", title: "Many features and data preparation", topics: ["linear", "prep"], labs: [], lessons: [
      ["y21", "Multiple features", { yt: "jXg0vU0y1ak", d: "9:52" }, "ml:11"],
      ["y22", "Vectorization, part 1", { yt: "U6zuBcmLxSg", d: "6:55" }, "ml:11"],
      ["y23", "Vectorization, part 2", { yt: "uvTL1N02f04", d: "6:53" }, "ml:11"],
      ["y24", "Gradient descent for multiple regression", { yt: "YjpCQof9tI8", d: "7:46" }, "ml:12"],
      ["n1", "The normal equation", null, "ml:12"],
      ["y25", "Feature scaling, part 1", { yt: "YVtP5UGdgXg", d: "6:35" }, "ml:13"],
      ["y26", "Feature scaling, part 2", { yt: "gmJqLGrUscg", d: "7:35" }, "ml:13"],
      ["y27", "Checking gradient descent for convergence", { yt: "5g4H5_gsTpU", d: "5:40" }, "ml:13", "optional"],
      ["y28", "Choosing the learning rate", { yt: "P_9hNBVRldM", d: "6:07" }, "ml:14"],
      ["n2", "Preparing the data: EDA, missing values, encoding", null, "ml:14"],
      ["y29", "Feature engineering", { yt: "ecOdZlY9jsQ", d: "3:05" }, "ml:15-16"],
      ["y30", "Polynomial regression", { yt: "IFkRKJ5iBDE", d: "5:52" }, "ml:15", "optional"]
    ] },
    { id: "u5", title: "Logistic regression", topics: ["losses", "logistic"], labs: [], lessons: [
      ["y31", "Why we need classification", { yt: "p-ltr1C7u2o", d: "9:48" }, "ml:17"],
      ["y32", "Logistic regression", { yt: "xuTiAW0OR40", d: "9:49" }, "ml:17"],
      ["y33", "Decision boundary", { yt: "0az8RjxLLPQ", d: "10:43" }, "ml:18"],
      ["y34", "Cost function for logistic regression", { yt: "vq4Ie5xWhww", d: "12:00" }, "ml:19"],
      ["y35", "Simplified cost function", { yt: "YkTcK_LXAxw", d: "5:45" }, "ml:19"],
      ["y36", "Gradient descent for logistic regression", { yt: "6SZUnXEHCns", d: "6:32" }, "ml:20"]
    ] },
    { id: "u6", title: "Overfitting, regularization and metrics", topics: ["challenges", "fit", "split", "metrics", "mitigation", "regularization"], labs: [], lessons: [
      ["n3", "What can go wrong with the data", null, "ml:20"],
      ["y37", "The problem of overfitting", { yt: "8upNQi-40Q8", d: "11:53" }, "ml:21"],
      ["y38", "Addressing overfitting", { yt: "1kgcON0Eauc", d: "8:16" }, "ml:22"],
      ["y39", "Cost function with regularization", { yt: "NIiZZY7nlfU", d: "9:04" }, "ml:23"],
      ["y40", "Regularized linear regression", { yt: "jhrrw8Iuus0", d: "8:53" }, "ml:23"],
      ["y41", "Regularized logistic regression", { yt: "NhZXRzH2y-E", d: "5:33" }, "ml:23", "optional"],
      ["n19", "Ridge (L2) and Lasso (L1)", null, "ml:24"],
      ["e1", "Evaluating a model", { dl: "nu630/evaluating-a-model", d: "10 min" }, "ml:42"],
      ["e2", "Validation sets and K-Fold", { dl: "tlr9s/model-selection-and-training-cross-validation-test-sets", d: "13 min" }, "ml:42-43"],
      ["e3", "Diagnosing bias and variance", { dl: "y39ou/diagnosing-bias-and-variance" }, "ml:44-45"],
      ["e4", "Baseline performance", { dl: "b0n9x/establishing-a-baseline-level-of-performance" }, "ml:44"],
      ["n4", "Loss, metrics, MAE and MSE", null, "ml:48"],
      ["e5", "Accuracy fails on skewed data", { dl: "d30b0/error-metrics-for-skewed-datasets" }, "ml:48"],
      ["e6", "Precision and recall", { dl: "azi4u/trading-off-precision-and-recall" }, "ml:49"]
    ] },
    { id: "u7", title: "SVM, k-NN, trees and ensembles", topics: ["knn", "svm", "trees"], labs: [], lessons: [
      ["n7", "k-nearest neighbours", null, "ml:54"],
      ["n6", "Support vector machines", null, "ml:55"],
      ["t1", "Decision tree model", { dl: "jxmy0/decision-tree-model", d: "7 min" }, "ml:50"],
      ["t2", "How a tree learns", { dl: "bu7x1/learning-process", d: "11 min" }, "ml:51"],
      ["t3", "Measuring purity", { dl: "aw68s/measuring-purity" }, "ml:50"],
      ["t4", "Choosing a split: information gain", { dl: "ldh8i/choosing-a-split%3A-information-gain" }, "ml:50-51"],
      ["t6", "Sampling with replacement", { dl: "v99dp/sampling-with-replacement" }, "ml:52"],
      ["t7", "Random forest", { dl: "byr43/random-forest-algorithm" }, "ml:52"],
      ["t8", "Boosting and XGBoost", { dl: "fvguk/xgboost" }, "ml:53"],
      ["t9", "When to use trees", { dl: "zkwq1/when-to-use-decision-trees" }, "ml:53 ml:56"]
    ] },
    { id: "u8", title: "Neural networks", topics: ["dl-intro", "neuron", "activation"], labs: [], lessons: [
      ["n8", "What is deep learning, and why now?", null, "ml:26"],
      ["c2", "Neurons and brains", { yt: "cd_KQbf-j_w", d: "10:52" }, "ml:26"],
      ["c3", "Demand prediction", { yt: "hRaXolnvhvk", d: "16:23" }, "ml:27"],
      ["c4", "Recognizing images", { yt: "O6gVUdIP0jk", d: "6:36" }, "ml:27"],
      ["c5", "Neural network layer", { yt: "PTmaWUe-_PY", d: "9:50" }, "ml:27"],
      ["c6", "More complex networks", { yt: "U3_08R1rXVQ", d: "8:10" }, "ml:28"],
      ["c7", "Forward propagation", { yt: "ojd42PdpPcc", d: "5:24" }, "ml:28"],
      ["n20", "A full layer at once: vectorization", null, "ml:31-32"],
      ["a2", "Alternatives to the sigmoid", { dl: "cgi5x/alternatives-to-the-sigmoid-activation" }, "ml:35"],
      ["a3", "Choosing activation functions", { dl: "v1drv/choosing-activation-functions" }, "ml:35"],
      ["a1", "Why we need activation functions", { dl: "zoezq/why-do-we-need-activation-functions%3F" }, "ml:35"],
      ["a4", "Multiclass classification", { dl: "dtb0z/multiclass" }, "ml:36"],
      ["a5", "Softmax", { dl: "wects/softmax" }, "ml:36"]
    ] },
    { id: "u9", title: "Training and optimizers", topics: ["training", "optimizers", "design"], labs: [], lessons: [
      ["n9", "Training a network, step by step", null, "ml:33"],
      ["n10", "Batches, epochs and shuffling", null, "ml:34"],
      ["b1", "Backpropagation: computation graph", { dl: "vu8v5/computation-graph" }, "ml:40-41"],
      ["n11", "Momentum, AdaGrad and RMSProp", null, "ml:38"],
      ["b3", "Adam", { dl: "qj0t1/advanced-optimization" }, "ml:38"],
      ["n12", "AdamW and the final choice", null, "ml:39"],
      ["b4", "Other layer types", { dl: "i5cjn/additional-layer-types" }, "ml:39"]
    ] },
    { id: "u12", title: "Unsupervised learning", topics: ["kmeans", "pca", "tsne", "autoencoders"], labs: [], lessons: [
      ["k1", "What is clustering?", { dl: "ci95w/what-is-clustering%3F" }, "ml:58"],
      ["k2", "K-Means intuition", { dl: "o2aux/k-means-intuition" }, "ml:58"],
      ["k3", "K-Means algorithm", { dl: "q7dml/k-means-algorithm" }, "ml:58"],
      ["k4", "K-Means: starting points", { dl: "l4amj/initializing-k-means" }, "ml:59"],
      ["k5", "Choosing the number of clusters, and limits", { dl: "lsn7t/choosing-the-number-of-clusters" }, "ml:59"],
      ["k6", "PCA: reducing the features", { dl: "mrb11/reducing-the-number-of-features" }, "ml:62"],
      ["k7", "PCA algorithm", { dl: "v5927/pca-algorithm" }, "ml:62"],
      ["k8", "PCA for pictures and compression", { dl: "hzouu/pca-and-data-visualization" }, "ml:62-63"],
      ["n14", "t-SNE", null, "ml:63"],
      ["n15", "Autoencoders", null, "ml:63-64"],
      ["x1", "Course-only topics: ML projects and anomaly detection", null, "ml:46-47 ml:60-61", "optional"]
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
  // sheets = review sheet pages in ModfiyLec. sums = KAUST day summaries, s1 to s4 (pictures in notes/s1/ to notes/s4/)
  revision: [
    { id: "r1", title: "Regression and classification", units: ["u1", "u2", "u3", "u5"], sheets: [10, 16, 24], sums: ["s1", "s2"], practical: [] },
    { id: "r2", title: "Overfitting, regularization and metrics", units: ["u6"], sheets: [24, 49], sums: ["s1"], practical: [] },
    { id: "r3", title: "SVM, trees and unsupervised learning", units: ["u7", "u12"], sheets: [56, 64], sums: ["s2", "s4"], practical: [] },
    { id: "r4", title: "Deep learning", units: ["u8", "u9"], sheets: [32, 41], sums: ["s3"], practical: [] },
    { id: "r5", title: "Practical: the 2024 exam, labs and exercises", units: ["u4", "u10", "u13"], sheets: [], sums: [], practical: ["q1", "q2", "q3"] }
  ],
  noteNames: { ml: "ModfiyLec", s1: "Summary, Day 1", s2: "Summary, Day 2", s3: "Summary, Day 3", s4: "Summary, Day 4" },
  sumPages: { s1: 6, s2: 8, s3: 5, s4: 6 }
};
