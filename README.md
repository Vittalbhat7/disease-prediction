# HealthPredict AI – Multi-Disease Prediction System

**HealthPredict AI** is a machine learning-based disease prediction system that estimates the likelihood of three health conditions using patient health-related inputs.

The project combines data analysis, machine learning, model evaluation, a FastAPI backend, and cloud deployment to provide an interactive disease prediction application.

## Live Application

- **Web Application:** [HealthPredict AI](https://main.d36aunch2lijfm.amplifyapp.com/)
- **API Documentation:** [FastAPI Swagger UI](https://cqon6s21ga.execute-api.ap-south-1.amazonaws.com/docs)
- **Backend API:** AWS API Gateway + AWS Lambda

## Supported Disease Predictions

| Disease | Selected Model | Test Accuracy |
|---|---|---:|
| Diabetes | Tuned Random Forest | 88.96% |
| Cardiovascular Disease | Tuned Gradient Boosting | 73.22% |
| Liver Disease | Tuned Gradient Boosting | 74.56% |

*These are experimental test-set results from the model development notebooks, not guarantees of prediction accuracy on real-world patients.*

## Machine Learning Workflow

Each disease prediction module follows a structured machine learning workflow:

1. **Exploratory Data Analysis (EDA):** Study feature distributions, correlations, target distributions and dataset quality.
2. **Data Preprocessing:** Handle missing values, duplicate records, invalid values, categorical features and numerical scaling where required.
3. **Model Training:** Train and compare multiple classification algorithms.
4. **Hyperparameter Tuning:** Apply GridSearchCV with cross-validation to identify suitable model parameters.
5. **Model Evaluation:** Evaluate models using multiple classification metrics.
6. **Weighted Model Scoring:** Compare models using a weighted combination of evaluation metrics.
7. **Final Model Selection:** Select the most suitable model based on the evaluation results and disease-specific requirements.
8. **Model Saving:** Save the selected trained models using Joblib for backend integration.

## Datasets Used

### 1. Diabetes Prediction

- **Dataset:** Pima Indians Diabetes Dataset
- **Records:** 768
- **Features:** 8 input features
- **Target:** Outcome

Input features include:
- Pregnancies
- Glucose
- Blood Pressure
- Skin Thickness
- Insulin
- BMI
- Diabetes Pedigree Function
- Age

### 2. Cardiovascular Disease Prediction

- **Dataset:** Cleaned cardiovascular dataset (`cardio_cleaned.csv`)
- **Records:** 68,751
- **Input Features:** 11
- **Target:** `cardio`

Features include:
- Age
- Gender
- Height and Weight
- Systolic and Diastolic Blood Pressure
- Cholesterol
- Glucose
- Smoking
- Alcohol Consumption
- Physical Activity

### 3. Liver Disease Prediction

- **Dataset:** Indian Liver Patient Dataset (`indian_liver_patient.csv`)
- **Initial Records:** 583
- **Records after duplicate removal:** 570
- **Input Features:** 10
- **Target:** Dataset

Preprocessing included duplicate removal and median imputation for missing values in `Albumin_and_Globulin_Ratio`.

## Models Evaluated

The following classification algorithms were trained and compared:

- Logistic Regression
- Decision Tree
- Random Forest
- Gradient Boosting
- XGBoost

Hyperparameter tuning was performed for the tree-based models using GridSearchCV and cross-validation.

## Final Model Performance

The following results are from the final selected models in the respective notebooks.

### Diabetes – Tuned Random Forest

| Metric | Result |
|---|---:|
| Accuracy | 88.96% |
| Cross-validation Accuracy | 89.42% |

### Cardiovascular Disease – Tuned Gradient Boosting

| Metric | Result |
|---|---:|
| Accuracy | 73.22% |
| Precision | 74.87% |
| Recall | 69.09% |
| F1-Score | 71.86% |
| ROC-AUC | 80.10% |

### Liver Disease – Tuned Gradient Boosting

| Metric | Result |
|---|---:|
| Accuracy | 74.56% |
| Precision | 74.07% |
| Recall | 98.77% |
| F1-Score | 84.66% |
| F2-Score | 92.59% |
| ROC-AUC | 80.12% |

## Weighted Model Scoring

Model selection was not based on accuracy alone. A weighted scoring approach was used to compare candidate models using multiple evaluation metrics, with different metric weights assigned according to the requirements of each disease prediction task.

### Metric Weights

| Disease | Accuracy | Precision | Recall | F1-Score | ROC-AUC |
|---|---:|---:|---:|---:|---:|
| Diabetes | 25% | 15% | 30% | 20% | 10% |
| Cardiovascular Disease | 10% | 15% | 30% | 30% | 15% |
| Liver Disease | 10% | 15% | 30% | 30% | 15% |

### Weighted Scoring Formulas

**Diabetes:**
```text
Score = (0.25 × Accuracy) +
        (0.15 × Precision) +
        (0.30 × Recall) +
        (0.20 × F1-Score) +
        (0.10 × ROC-AUC)
```

**Cardiovascular Disease:**
```text
Score = (0.10 × Accuracy) +
        (0.15 × Precision) +
        (0.30 × Recall) +
        (0.30 × F1-Score) +
        (0.15 × ROC-AUC)
```

**Liver Disease:**
```text
Score = (0.10 × Accuracy) +
        (0.15 × Precision) +
        (0.30 × Recall) +
        (0.30 × F1-Score) +
        (0.15 × ROC-AUC)
```

All metric values are represented between 0 and 1 before applying the weights.

The weighted score provides an overall comparison of candidate models based on the selected evaluation priorities. The model with the highest weighted score was selected as the final candidate, alongside consideration of individual evaluation metrics and confusion matrix results.

This approach gives greater importance to Recall and F1-Score, helping balance the identification of positive cases with overall classification performance.
## Application Architecture

```text
          User
           |
           v
   Frontend Application
    HTML, CSS, JavaScript
           |
           v
       AWS Amplify
      Frontend Hosting
           |
           v
      API Gateway
        HTTP API
           |
           v
      AWS Lambda
      FastAPI Backend
           |
           v
     Model Loading
           |
     +-----+-----+
     |     |     |
     v     v     v
 Diabetes Cardio Liver
   Model  Model  Model
     |     |     |
     +-----+-----+
           |
           v
  Prediction & Probability
           |
           v
     Frontend Result
```

## Technologies Used

**Programming and Data Analysis**
- Python
- Pandas
- NumPy
- Matplotlib
- Seaborn

**Machine Learning**
- Scikit-learn
- XGBoost
- Classification Algorithms
- GridSearchCV
- Cross-Validation
- Hyperparameter Tuning
- Weighted Model Scoring

**Backend**
- FastAPI
- Pydantic
- Joblib
- Mangum

**Frontend**
- HTML
- CSS
- JavaScript

**Cloud Deployment**
- Docker
- AWS Lambda
- Amazon ECR
- Amazon API Gateway
- AWS Amplify

## API Endpoints

The deployed FastAPI backend provides the following endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check backend health and model loading status |
| POST | `/predict/diabetes` | Diabetes prediction |
| POST | `/predict/cardiovascular` | Cardiovascular disease prediction |
| POST | `/predict/liver` | Liver disease prediction |

Interactive API documentation is available through Swagger UI:

[Open API Documentation](https://cqon6s21ga.execute-api.ap-south-1.amazonaws.com/docs)

## Project Structure

```text
HealthPredict-AI/
│
├── frontend/
│   ├── index.html
│   ├── diabetes.html
│   ├── cardiovascular.html
│   ├── liver.html
│   └── assets/
│       ├── css/
│       └── js/
│
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   ├── Dockerfile
│   ├── .dockerignore
│   └── models/
│       ├── diabetes_model_version1.pkl
│       ├── cardio_model_version1.pkl
│       └── liver_disease_model_version1.pkl
│
├── notebook/
│   ├── EDA-diabetes.ipynb
│   ├── Logistic Regression-diabetes.ipynb
│   ├── decision tree-diabetes.ipynb
│   ├── random forest -diabetes.ipynb
│   ├── gradient boosting-diabetes.ipynb
│   ├── XGBoosting-diabetes.ipynb
│   ├── Cardio_Disease_Model_Training.ipynb
│   └── Liver_Disease_notebook.ipynb
│
└── README.md
```

*The structure above is a representative project layout.*

## Future Improvements

- Improve model generalization using additional and diverse datasets.
- Perform further model validation and threshold optimization.
- Improve prediction explainability.
- Enhance frontend usability and accessibility.
- Expand documentation and testing.

## Disclaimer

HealthPredict AI is an educational and demonstration project developed for machine learning and software engineering purposes.

Predictions are based on trained machine learning models and are not medical diagnoses. The application must not be used as a substitute for professional medical advice, diagnosis or treatment.
