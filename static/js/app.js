const form = document.getElementById("detect-form");
const fileInput = document.getElementById("csv-file");
const fileName = document.getElementById("file-name");
const contamination = document.getElementById("contamination");
const estimators = document.getElementById("estimators");
const statusBox = document.getElementById("status");
const runButton = document.getElementById("run-button");
let debounceTimer;

fileInput.addEventListener("change", () => {
  fileName.textContent = fileInput.files[0]?.name || "or drag and drop a .csv file here";
  if (fileInput.files.length) runDetection();
});

contamination.addEventListener("input", () => {
  document.getElementById("contamination-value").textContent = Number(contamination.value).toFixed(2);
  scheduleDetection();
});
estimators.addEventListener("input", () => {
  document.getElementById("estimators-value").textContent = estimators.value;
  scheduleDetection();
});
form.addEventListener("submit", event => {
  event.preventDefault();
  runDetection();
});

function scheduleDetection() {
  if (!fileInput.files.length) return;
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(runDetection, 350);
}

async function runDetection() {
  if (!fileInput.files.length) {
    showStatus("Choose a CSV file before running the model.", true);
    return;
  }
  const payload = new FormData();
  payload.append("file", fileInput.files[0]);
  payload.append("contamination", contamination.value);
  payload.append("estimators", estimators.value);
  runButton.disabled = true;
  showStatus("Analyzing your dataset…", false);
  try {
    const response = await fetch("/api/detect", { method: "POST", body: payload });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Unable to process this file.");
    renderResults(result);
    showStatus(`Analysis complete · ${result.filename}`, false);
  } catch (error) {
    showStatus(error.message, true);
  } finally {
    runButton.disabled = false;
  }
}

function showStatus(message, isError) {
  statusBox.textContent = message;
  statusBox.classList.toggle("error", isError);
}

function renderResults(data) {
  document.getElementById("results").classList.remove("hidden");
  document.getElementById("rows-count").textContent = data.rows_analyzed.toLocaleString();
  document.getElementById("anomaly-count").textContent = data.anomaly_count.toLocaleString();
  document.getElementById("normal-count").textContent = data.normal_count.toLocaleString();
  document.getElementById("anomaly-rate").textContent =
    `${(100 * data.anomaly_count / data.rows_analyzed).toFixed(1)}%`;
  document.getElementById("chart-subtitle").textContent =
    `${data.x_feature} vs ${data.y_feature} · Hover over a point to inspect its row and score`;
  document.getElementById("features-used").textContent =
    `Features used by the model: ${data.features_used.join(", ")}. The chart displays the first two numeric features; all listed numeric features are used for detection.`;

  const normal = data.points.filter(point => point.label === "Normal");
  const anomalies = data.points.filter(point => point.label === "Anomaly");
  const common = {
    mode: "markers",
    type: "scatter",
    hovertemplate: "Row %{customdata[0]}<br>X: %{x}<br>Y: %{y}<br>Score: %{customdata[1]:.4f}<extra></extra>"
  };
  const traces = [
    {...common, name: "Normal", x: normal.map(p => p.x), y: normal.map(p => p.y),
      customdata: normal.map(p => [p.row, p.score]), marker: {color: "#7c9cff", size: 8, opacity: .75}},
    {...common, name: "Anomaly", x: anomalies.map(p => p.x), y: anomalies.map(p => p.y),
      customdata: anomalies.map(p => [p.row, p.score]), marker: {color: "#ff6e86", size: 11, symbol: "diamond"}}
  ];
  Plotly.react("chart", traces, {
    paper_bgcolor: "rgba(0,0,0,0)", plot_bgcolor: "rgba(0,0,0,0)",
    font: {color: "#aab7d0"}, margin: {l: 60, r: 25, t: 20, b: 60},
    xaxis: {title: data.x_feature, gridcolor: "#293858", zerolinecolor: "#293858"},
    yaxis: {title: data.y_feature, gridcolor: "#293858", zerolinecolor: "#293858"},
    legend: {orientation: "h", y: 1.12, x: 0.02},
    hoverlabel: {bgcolor: "#182541", font: {color: "#fff"}}
  }, {responsive: true, displaylogo: false});
}
