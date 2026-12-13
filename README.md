# Interactive Anomaly Detection System Using Isolation Forest

An interactive, full-stack Machine Learning application that detects unusual data patterns using the **Isolation Forest algorithm**. Built with Python, Flask, Scikit-learn, and Plotly.js, the application allows users to upload CSV datasets, configure model parameters, and visualize detected anomalies through an interactive dashboard.

---

## 1. Project Overview

Anomaly detection is an important technique in Machine Learning used to identify unusual observations that differ significantly from normal patterns in a dataset.

This project implements an interactive anomaly detection system using the **Isolation Forest algorithm**, an unsupervised Machine Learning technique that identifies outliers by isolating observations through random partitioning.

The application provides a user-friendly interface where users can upload datasets, adjust model parameters, and visualize normal observations and anomalies without manually writing Python code.

## 2. Problem Statement

Identifying unusual patterns in large datasets is challenging when performed manually. Traditional approaches often require predefined labels or extensive manual analysis.

The objective of this project is to develop an interactive web-based system that automatically identifies anomalous observations using an unsupervised Machine Learning algorithm.

The system aims to simplify anomaly detection and make Machine Learning results easier to understand through interactive visualizations.

## 3. Project Objectives

- Implement the Isolation Forest algorithm using Scikit-learn.
- Develop a web interface for uploading CSV datasets.
- Allow users to configure contamination and number of estimators.
- Identify and classify normal observations and anomalies.
- Calculate anomaly scores for individual observations.
- Display results through interactive Plotly scatter plots.
- Provide sample datasets for testing and demonstration.
- Develop a simple and accessible interface for non-technical users.

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| Python | Core programming language |
| Flask | Backend development and API handling |
| Scikit-learn | Isolation Forest implementation |
| Pandas | Dataset processing and manipulation |
| NumPy | Numerical operations |
| HTML5 | Webpage structure |
| CSS3 | Dashboard styling |
| JavaScript | Frontend interactions |
| Plotly.js | Interactive data visualization |

## 5. Algorithm: Isolation Forest

Isolation Forest is an unsupervised Machine Learning algorithm designed specifically for anomaly detection.

Unlike traditional classification algorithms, it does not require pre-labelled training data.

### How It Works

1. Randomly selects a feature from the dataset.
2. Randomly selects a split value between the minimum and maximum values of that feature.
3. Divides the observations into smaller groups.
4. Repeats the partitioning process through multiple isolation trees.
5. Identifies observations that require fewer partitions to become isolated.

Anomalies are generally easier to isolate than normal observations because they tend to have unusual feature values.

### Model Parameters

**Contamination**

Determines the expected proportion of anomalies in the dataset.

- Lower contamination generally identifies fewer anomalies.
- Higher contamination generally identifies more anomalies.

**Number of Estimators**

Specifies the number of isolation trees used by the model.

- A higher number of estimators can improve result stability.
- Increasing the number of trees can also increase computation time.

### Anomaly Classification

The Isolation Forest model returns two types of predictions:

- `1` – Normal observation.
- `-1` – Anomalous observation.

The model also calculates a decision score for each observation. Lower scores indicate more unusual observations.

## 6. System Architecture

The application follows a simple client-server architecture.

```text
             USER
               |
               v
       FRONTEND INTERFACE
        HTML, CSS, JavaScript
               |
               v
         CSV FILE UPLOAD
               |
               v
          FLASK BACKEND
               |
               v
       DATA PREPROCESSING
        Pandas and NumPy
               |
               v
       ISOLATION FOREST
          Scikit-learn
               |
               v
       ANOMALY PREDICTION
       Labels and Scores
               |
               v
        PLOTLY.JS CHART
               |
               v
       RESULTS DASHBOARD
```

## 7. Application Features

### 7.1 CSV Dataset Upload

Users can upload their own CSV datasets through the web interface.

The application performs basic validation before processing the uploaded file.

### 7.2 Data Preprocessing

The backend:

- Reads uploaded CSV files using Pandas.
- Selects numeric columns.
- Handles infinite and missing numeric values.
- Replaces missing values with column medians.
- Validates the number of usable rows and numeric features.

### 7.3 Interactive Model Configuration

Users can dynamically adjust:

- Contamination parameter.
- Number of estimators.

Changing either parameter automatically triggers a new analysis without refreshing the webpage.

### 7.4 Anomaly Detection

The Isolation Forest algorithm processes the numeric features and classifies observations as normal or anomalous.

### 7.5 Interactive Visualization

Plotly.js displays the detection results through a scatter plot.

- Blue points represent normal observations.
- Pink diamond points represent anomalies.

Users can hover over individual points to inspect their row number and anomaly score.

### 7.6 Results Dashboard

The dashboard displays:

- Total rows analyzed.
- Number of anomalies detected.
- Number of normal observations.
- Anomaly detection percentage.

## 8. Sample Datasets

The project includes two sample datasets to demonstrate the application.

| Dataset | Description |
|---|---|
| Customer Activity | Contains transaction activity, average transaction amount, account age, and failed login information. |
| Network Traffic | Contains network-related measurements such as bytes sent, bytes received, connection duration, and packet count. |

Users can also upload their own datasets.

### Dataset Requirements

- CSV file format.
- At least two numeric columns.
- At least 10 usable numeric observations.
- Maximum upload size: 10 MB.

Non-numeric columns are ignored during model training.

The application uses all valid numeric features for anomaly detection, while the visualization displays the first two numeric features.

## 9. Project Structure

```text
isolation_forest_anomaly_detector/
│
├── app.py
├── requirements.txt
├── README.md
├── .gitignore
│
├── templates/
│   └── index.html
│
├── static/
│   ├── css/
│   │   └── style.css
│   │
│   └── js/
│       └── app.js
│
├── sample_data/
│   ├── customer_activity.csv
│   └── network_traffic.csv
│
└── screenshots/
    ├── dashboard.png
    ├── anomaly_results.png
    └── model_output.png
```

## 10. Installation and Execution

Follow these instructions to run the project locally.

### Prerequisites

- Python 3.10 or newer.
- Visual Studio Code (recommended).
- Git (for version control).

### Step 1: Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
```

### Step 2: Navigate to the Project Directory

```bash
cd isolation_forest_anomaly_detector
```

### Step 3: Create a Virtual Environment

```bash
python -m venv .venv
```

### Step 4: Activate the Virtual Environment

For Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

If script execution is blocked:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

Then activate the environment again.

### Step 5: Install Dependencies

```bash
python -m pip install --upgrade pip
pip install -r requirements.txt
```

### Step 6: Run the Application

```bash
python app.py
```

### Step 7: Open the Application

Open your browser and visit:

```text
http://127.0.0.1:5000
```

The application is now ready to use.

## 11. Application Screenshots

### Main Dashboard

![Main Dashboard](screenshots/dashboard.png)

### Anomaly Detection Results

![Anomaly Detection Results](screenshots/anomaly_results.png)

### Model Output and Explanation

![Model Output](screenshots/model_output.png)

## 12. Experimental Results

The application was tested using the provided sample datasets.

For the Customer Activity dataset, the initial model configuration produced the following results:

| Evaluation Metric | Result |
|---|---:|
| Total observations | 240 |
| Anomalies detected | 12 |
| Normal observations | 228 |
| Contamination | 0.05 |
| Anomaly rate | 5% |
| Number of estimators | 100 |

The model successfully identified unusual observations and displayed them separately from normal observations through the interactive scatter plot.

The application was also tested using the Network Traffic dataset and different model parameter configurations.

## 13. Real-World Applications

The Isolation Forest algorithm can be applied in several practical domains:

**Fraud Detection:** Identifying unusual financial transactions and suspicious activity.

**Network Security:** Detecting unusual network traffic and potentially suspicious connections.

**Quality Control:** Identifying defective products or unusual manufacturing measurements.

**Customer Analytics:** Detecting unusual customer behaviour and activity patterns.

**System Monitoring:** Identifying unexpected changes in system performance.

## 14. Limitations and Future Enhancements

### Current Limitations

- The visualization displays only the first two numeric features.
- Model performance depends on the quality and characteristics of the uploaded dataset.
- The application does not store uploaded datasets or previous analysis results.
- Anomaly predictions require domain knowledge and further investigation before making real-world decisions.

### Future Enhancements

- Add more visualization techniques, including PCA-based dimensionality reduction.
- Support additional machine learning anomaly detection algorithms.
- Introduce downloadable anomaly detection reports.
- Add historical analysis and comparison functionality.
- Improve dataset exploration and feature selection.
- Introduce more advanced evaluation techniques using labelled test datasets.

## 15. Conclusion

This project demonstrates the practical implementation of an unsupervised Machine Learning algorithm within a full-stack web application.

By integrating Flask, Scikit-learn, Pandas, and Plotly.js, the system provides an interactive environment for identifying and visualizing anomalous observations in structured datasets.

The project also demonstrates how machine learning models can be made accessible through simple web interfaces, allowing users to experiment with model parameters and understand detection results without requiring extensive programming knowledge.

Overall, the **Interactive Anomaly Detection System Using Isolation Forest** provides a practical demonstration of Machine Learning, data preprocessing, backend development, and interactive data visualization.


