/* Time series practice questions, written from the KAUST Day 4 slides. They are NOT past exam questions. */
window.QUESTION_BANK = window.QUESTION_BANK || {};
window.QUESTION_BANK["time-series"] = {
  title: "Day 4 – Time Series",
  topics: [
    { id: "ts-basics", title: "Time series basics" },
    { id: "ts-acf", title: "ACF & PACF" },
    { id: "ts-arima", title: "ARIMA family" },
    { id: "ts-eval", title: "Splitting & metrics" }
  ],
  questions: [
    ["ts-basics", "What is the main difference between seasonality and a cycle?", ["Seasonality has a fixed, known period; a cycle does not", "A cycle always repeats every 12 months", "Seasonality only appears in daily data", "There is no difference"], 0, "Seasonality is tied to the calendar, so its period S is known. The length of a cycle changes each time.", 9],
    ["ts-basics", "A series is 20, 22, 19, 25. What is the series after first differencing?", ["20, 42, 61, 86", "2, 3, 6", "2, −3, 6", "−2, 3, −6"], 2, "Differencing gives $x_t - x_{t-1}$: 22−20 = 2, 19−22 = −3, 25−19 = 6.", 14],
    ["ts-basics", "Which of these is NOT needed for a weakly stationary series?", ["Constant mean", "Constant variance", "Autocorrelation that depends only on the lag", "A mean of exactly zero"], 3, "The mean must stay constant, but it can have any value. White noise is the special case with mean zero.", 17],
    ["ts-basics", "What does first differencing usually remove?", ["The noise", "The trend", "The outliers", "The missing values"], 1, "If a series grows by about the same amount each step, its differences move around a constant.", 19],
    ["ts-basics", "You add lag 1 and lag 2 columns to a table with 6 rows. How many complete rows are left?", ["6", "5", "4", "3"], 2, "Row 1 has no past values and row 2 has no lag 2. Both are dropped, so 4 rows remain.", 12],
    ["ts-basics", "Seasonal swings become larger as the series grows. Which decomposition fits?", ["Multiplicative: $x_t = T_t \\times S_t \\times R_t$", "Additive: $x_t = T_t + S_t + R_t$", "Neither can be used", "Both are always the same"], 0, "Additive fits swings that keep the same size. Multiplicative fits swings that grow with the level.", 21],
    ["ts-basics", "What happens when the smoothing window is very large?", ["The line follows the data too closely", "The line is smooth but may lose important detail", "The series becomes white noise", "The variance grows"], 1, "A small window stays noisy. A large window is smooth but can hide detail.", 20],
    ["ts-acf", "The ACF bars decay very slowly over many lags. What should you do first?", ["Fit an MA model", "Remove the outliers", "Difference the series", "Look at the PACF to choose p"], 2, "A slowly decaying ACF is the classic sign of a non-stationary series. Difference it, then look again.", 24],
    ["ts-acf", "The PACF cuts off sharply after lag 2 and the ACF tails off slowly. Which model fits?", ["MA(2)", "AR(2)", "White noise", "ARIMA(0, 2, 0)"], 1, "The PACF identifies AR models: count its significant bars to get p.", 33],
    ["ts-acf", "The ACF has one significant spike at lag 1, then nothing. The PACF fades slowly. Which model fits?", ["MA(1)", "AR(1)", "AR(3)", "SARIMA with S = 12"], 0, "An MA(q) model has an ACF that is zero after lag q.", 40],
    ["ts-acf", "What does the PACF at lag k measure?", ["The total correlation between $x_t$ and $x_{t-k}$", "The average of the first k values", "The error of the forecast at step k", "The direct correlation at lag k, without the effect of the lags in between"], 3, "The ACF measures total correlation. The PACF removes what is passed along by the values in between.", 25],
    ["ts-acf", "All ACF bars of the residuals are inside the noise zone. What does this mean?", ["The model missed some structure", "The residuals look like white noise, so the model is adequate", "The series must be differenced again", "The model is overfitting"], 1, "Residuals should have no autocorrelation left.", 51],
    ["ts-arima", "In ARIMA(p, d, q), what does d mean?", ["The number of past errors", "The seasonal period", "How many times the series is differenced", "The number of past values"], 2, "p counts past values (AR), d counts differencing, and q counts past errors (MA).", 41],
    ["ts-arima", "Which model is the same as ARIMA(1, 0, 0)?", ["AR(1)", "MA(1)", "White noise", "A random forest"], 0, "Only the AR part is used: no differencing and no MA terms.", 41],
    ["ts-arima", "What does an MA model use to predict today's value?", ["The average of the last q values", "Past values of another series", "The seasonal pattern only", "Past shocks (forecast errors)"], 3, "AR remembers past values. MA remembers past surprises. It is not the same as moving-average smoothing.", 36],
    ["ts-arima", "An MA(1) model has $\\theta_1 = 0.7$. A shock of +2 happens on Monday. What is its effect on Wednesday?", ["+1.4", "0", "+0.98", "+2"], 1, "The shock gives +2 on Monday and 0.7 × 2 = +1.4 on Tuesday. After lag q = 1 it is forgotten.", 38],
    ["ts-arima", "You compare models by AIC: AR(1) = 105.3, MA(1) = 112.7, ARMA(1,1) = 106.1. Which one do you prefer?", ["MA(1), because its AIC is the highest", "ARMA(1,1), because it has more parameters", "AR(1), because its AIC is the lowest", "AIC cannot compare them"], 2, "Lower AIC is better. You still have to check the coefficients and the residuals.", 45],
    ["ts-arima", "The Ljung-Box test on the residuals gives p = 0.40. What do you conclude?", ["No autocorrelation is left, so the model is adequate", "The model must be rejected", "The series is not stationary", "The forecast is 40% accurate"], 0, "p > 0.05 means there is no evidence of remaining autocorrelation.", 51],
    ["ts-arima", "In ARIMA(1, 0, 0) × (0, 1, 1)₁₂, what does the 12 mean?", ["12 models are compared", "The model uses 12 past errors", "The first 12 rows are dropped", "The seasonal pattern repeats every 12 steps"], 3, "The small number is S, the seasonal period. For monthly data with a yearly pattern, S = 12.", 55],
    ["ts-arima", "What does the X in ARIMAX add?", ["Extra seasonal terms", "Other input variables that help the forecast", "A second differencing step", "Cross-validation"], 1, "X means exogenous: outside inputs, for example the gas rate when we forecast CO2.", 64],
    ["ts-eval", "Why is a random train/test split wrong for time series?", ["It makes the training set too small", "It removes the trend", "The model can see the future during training", "It only works for classification"], 2, "This is data leakage: the results look good but fail in real use. Always train on the past and test on the future.", 57],
    ["ts-eval", "What is walk-forward validation?", ["Training on a growing past window and testing on the next period, again and again", "Shuffling the data before each fold", "Testing on the past and training on the future", "Using the same split many times"], 0, "It gives several test periods and still never trains on the future.", 60],
    ["ts-eval", "RMSE is much larger than MAE. What does this suggest?", ["All errors have the same size", "A few errors are very large", "The model is perfect", "The series is stationary"], 1, "Squaring makes large errors count more, so a big gap points to some large errors.", 78],
    ["ts-eval", "When is MAPE a bad choice?", ["When the series has a trend", "When the data is monthly", "When the forecast is too high", "When some actual values are zero or close to zero"], 3, "MAPE divides by the actual value, so it explodes when that value is near zero.", 80]
  ].map(function (q, i) {
    return { id: "ts-" + String(i + 1).padStart(3, "0"), src: "Practice, from KAUST Day 4 slides", topic: q[0], text: q[1], options: q[2], answer: q[3], explanation: { en: q[4] }, slide: "d4:" + q[5] };
  })
};
