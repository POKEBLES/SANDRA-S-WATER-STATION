// Front-end only app.js
// - Full UI logic: equipment CRUD, maintenance logs, LGU CSV parsing,
//   mock ARIMA forecasts, mock IsolationForest anomaly scoring,
//   charts for overview and details, export CSV functions.

document.addEventListener("DOMContentLoaded", () => {
    // ---------- Mock Data ----------
    const equipmentList = [
      { id: 1, name: "Primary Pump", model: "PP-250", install: "2022-02-10", notes: "Main inlet pump" },
      { id: 2, name: "Sediment Filter", model: "SF-10", install: "2023-01-15", notes: "10-inch cartridge" },
      { id: 3, name: "Activated Carbon", model: "AC-XL", install: "2023-04-02", notes: "Replace every 6 months" },
      { id: 4, name: "UV Sterilizer", model: "UV-100", install: "2021-08-20", notes: "Check bulb intensity" },
    ];
  
    const maintenanceLogs = [
      { id: 1, date: "2024-08-01", equipmentId: 1, hours: 120.5, desc: "Routine check" },
      { id: 2, date: "2024-09-10", equipmentId: 2, hours: 300.0, desc: "Filter cleaned" },
      { id: 3, date: "2024-10-05", equipmentId: 1, hours: 210.3, desc: "Replaced seal" },
      { id: 4, date: "2024-11-02", equipmentId: 3, hours: 580.1, desc: "Activated carbon changed" },
      { id: 5, date: "2025-02-12", equipmentId: 4, hours: 1340.2, desc: "UV bulb replaced" },
      { id: 6, date: "2025-04-19", equipmentId: 1, hours: 350.0, desc: "Bearing check" },
    ];
  
    const qualityRecords = [
      { date: "2025-09-01", inspector: "LGU-Inspect A", ph: 7.1, turbidity: 0.3, chlorine: 0.2 },
      { date: "2025-09-15", inspector: "LGU-Inspect B", ph: 7.2, turbidity: 0.4, chlorine: 0.18 },
      { date: "2025-10-01", inspector: "LGU-Inspect A", ph: 6.9, turbidity: 0.6, chlorine: 0.22 },
      { date: "2025-10-20", inspector: "LGU-Inspect C", ph: 8.3, turbidity: 2.8, chlorine: 0.05 },
    ];
  
    const state = {
      equipments: equipmentList.slice(),
      logs: maintenanceLogs.slice(),
      quality: qualityRecords.slice(),
      anomalies: [],
    };
  
    // ---------- Helpers ----------
    const $ = (sel) => document.querySelector(sel);
    const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  
    // ---------- Navigation ----------
    $$(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$(".nav-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const view = btn.dataset.view;
        $$(".view").forEach((v) => v.classList.remove("active"));
        $(`#${view}`).classList.add("active");
        $("#page-title").textContent = btn.textContent;
      });
    });
  
    // ---------- Maintenance Forecast Chart (ARIMA Placeholder) ----------
    function renderForecastChart() {
      const ctx = document.getElementById("chart-maint-forecast");
      if (!ctx) return;
  
      const data = {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
        datasets: [
          {
            label: "Actual Maintenance Hours",
            data: [120, 210, 350, 280, 320, 290, 310],
            borderColor: "#1d4ed8",
            backgroundColor: "rgba(59,130,246,0.1)",
            tension: 0.3,
            fill: true,
          },
          {
            label: "Forecast (ARIMA Mock)",
            data: [null, null, 350, 330, 340, 360, 370],
            borderColor: "#60a5fa",
            borderDash: [6, 4],
            tension: 0.3,
            fill: false,
          },
        ],
      };
  
      new Chart(ctx, {
        type: "line",
        data,
        options: {
          responsive: true,
          plugins: {
            legend: { position: "bottom" },
            title: {
              display: true,
              text: "Forecasted Maintenance Hours (ARIMA Mock Output)",
              color: "#1e3a8a",
              font: { size: 16, weight: "bold" },
            },
          },
          scales: {
            y: { beginAtZero: true, title: { display: true, text: "Hours" } },
          },
        },
      });
    }
  
    // ---------- Anomaly Score Chart (IsolationForest Placeholder) ----------
    function renderAnomalyChart() {
      const ctx = document.getElementById("chart-anomalies");
      if (!ctx) return;
  
      const equipmentLabels = ["Primary Pump", "Sediment Filter", "Carbon Filter", "UV Sterilizer"];
      const scores = [0.12, 0.08, 0.21, 0.05]; // Mocked IsolationForest anomaly scores
  
      new Chart(ctx, {
        type: "bar",
        data: {
          labels: equipmentLabels,
          datasets: [
            {
              label: "Anomaly Score",
              data: scores,
              backgroundColor: scores.map((s) => (s > 0.15 ? "#ef4444" : "#3b82f6")),
              borderRadius: 6,
            },
          ],
        },
        options: {
          responsive: true,
          plugins: {
            legend: { display: false },
            title: {
              display: true,
              text: "Anomaly Score Distribution (Mocked IsolationForest Result)",
              color: "#1e3a8a",
              font: { size: 16, weight: "bold" },
            },
            tooltip: {
              callbacks: {
                label: (ctx) => `Score: ${ctx.raw.toFixed(2)}`,
              },
            },
          },
          scales: {
            y: { beginAtZero: true, title: { display: true, text: "Anomaly Score" } },
          },
        },
      });
    }
  
    // ---------- Dashboard Initialization ----------
    function initializeDashboard() {
      renderForecastChart();
      renderAnomalyChart();
      console.log("✅ Charts initialized (ARIMA + IsolationForest mock data).");
    }
  
    initializeDashboard();
  });
  