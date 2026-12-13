from io import BytesIO
from flask import Flask, render_template, request, jsonify
import pandas as pd
from sklearn.ensemble import IsolationForest

app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = 10 * 1024 * 1024  # 10 MB


@app.get("/")
def index():
    return render_template("index.html")


@app.post("/api/detect")
def detect_anomalies():
    uploaded_file = request.files.get("file")
    if uploaded_file is None or uploaded_file.filename == "":
        return jsonify({"error": "Please choose a CSV file."}), 400
    if not uploaded_file.filename.lower().endswith(".csv"):
        return jsonify({"error": "Only CSV files are supported."}), 400

    try:
        contamination = float(request.form.get("contamination", "0.05"))
        estimators = int(request.form.get("estimators", "100"))
        if not 0.001 <= contamination <= 0.5:
            raise ValueError("Contamination must be between 0.001 and 0.5.")
        if not 50 <= estimators <= 500:
            raise ValueError("Number of estimators must be between 50 and 500.")

        df = pd.read_csv(uploaded_file)
        if df.empty:
            return jsonify({"error": "The uploaded CSV is empty."}), 400

        numeric_df = df.select_dtypes(include="number").replace([float("inf"), float("-inf")], pd.NA)
        numeric_df = numeric_df.dropna(axis=1, how="all")
        if numeric_df.shape[1] < 2:
            return jsonify({"error": "Your CSV must contain at least two numeric columns."}), 400

        # Impute missing numeric values with each column's median.
        numeric_df = numeric_df.fillna(numeric_df.median()).dropna(axis=0, how="any")
        if len(numeric_df) < 10:
            return jsonify({"error": "At least 10 complete numeric rows are required."}), 400

        model = IsolationForest(
            n_estimators=estimators,
            contamination=contamination,
            random_state=42,
            n_jobs=-1
        )
        labels = model.fit_predict(numeric_df)
        scores = model.decision_function(numeric_df)

        x_col, y_col = numeric_df.columns[:2]
        points = []
        for index, (x_value, y_value, label, score) in enumerate(
            zip(numeric_df[x_col], numeric_df[y_col], labels, scores)
        ):
            points.append({
                "row": int(index + 1),
                "x": float(x_value),
                "y": float(y_value),
                "label": "Anomaly" if label == -1 else "Normal",
                "score": float(score)
            })

        return jsonify({
            "success": True,
            "filename": uploaded_file.filename,
            "rows_analyzed": int(len(numeric_df)),
            "features_used": [str(column) for column in numeric_df.columns],
            "x_feature": str(x_col),
            "y_feature": str(y_col),
            "anomaly_count": int((labels == -1).sum()),
            "normal_count": int((labels == 1).sum()),
            "contamination": contamination,
            "estimators": estimators,
            "points": points
        })
    except (ValueError, pd.errors.ParserError) as error:
        return jsonify({"error": str(error)}), 400
    except Exception:
        app.logger.exception("Unexpected error during anomaly detection")
        return jsonify({"error": "Something went wrong while processing the CSV."}), 500


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
