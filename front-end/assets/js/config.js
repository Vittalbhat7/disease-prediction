"use strict";

/*
 * Central API configuration.
 * HealthPredict AI – AWS API Gateway
 */

window.APP_CONFIG = {
  API_BASE_URL: "https://cqon6s21ga.execute-api.ap-south-1.amazonaws.com/",

  API_ENDPOINTS: {
    diabetes: "/predict/diabetes",
    cardiovascular: "/predict/cardiovascular",
    liver: "/predict/liver"
  },

  REQUEST_TIMEOUT_MS: 20000
};