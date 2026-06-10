import Chart from "chart.js/auto";

const API_BASE = "http://localhost:3001";

const form = document.getElementById("log-form");
const formMessage = document.getElementById("form-message");
const totalSalesEl = document.getElementById("total-sales");
const totalCustomersEl = document.getElementById("total-customers");
const totalEntriesEl = document.getElementById("total-entries");
const chartCanvas = document.getElementById("sales-chart");

let chart;

async function loadSummary() {
  const res = await fetch(`${API_BASE}/api/summary`);
  const summary = await res.json();

  totalSalesEl.textContent = `$${summary.totalSales.toFixed(2)}`;
  totalCustomersEl.textContent = summary.totalCustomers;
  totalEntriesEl.textContent = summary.totalEntries;

  renderChart(summary.records);
}

function renderChart(records) {
  const labels = records.map((r) => r.date);
  const sales = records.map((r) => r.sales);
  const customers = records.map((r) => r.customers);

  if (chart) {
    chart.destroy();
  }

  chart = new Chart(chartCanvas, {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Sales ($)",
          data: sales,
          backgroundColor: "#2563eb",
          yAxisID: "y",
        },
        {
          label: "Customers",
          data: customers,
          backgroundColor: "#10b981",
          yAxisID: "y1",
        },
      ],
    },
    options: {
      responsive: true,
      scales: {
        y: { type: "linear", position: "left", beginAtZero: true },
        y1: { type: "linear", position: "right", beginAtZero: true, grid: { drawOnChartArea: false } },
      },
    },
  });
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const formData = new FormData(form);

  const payload = {
    date: formData.get("date"),
    sector: formData.get("sector"),
    sales: Number(formData.get("sales")),
    customers: Number(formData.get("customers")),
  };

  const res = await fetch(`${API_BASE}/api/log`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (res.ok) {
    formMessage.textContent = "Entry saved.";
    form.reset();
    loadSummary();
  } else {
    const error = await res.json();
    formMessage.textContent = `Error: ${error.error || "could not save entry"}`;
  }
});

loadSummary();
