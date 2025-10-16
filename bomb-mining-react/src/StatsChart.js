import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

export default function StatsChart({ chartData }) {
  const data = {
    labels: chartData.map((_, i) => `Game ${i}`),
    datasets: [
      {
        label: "Balance Over Time",
        data: chartData,
        borderColor: "#00ff88",
        backgroundColor: "rgba(0,255,136,0.12)",
        fill: true,
        tension: 0.3,
        pointRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: { beginAtZero: false },
    },
  };

  return (
    <div>
      <h5 className="text-success mb-3">📈 Balance History</h5>
      <Line data={data} options={options} />
    </div>
  );
}
