"use client";

import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  ChartData,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

interface LotteryEntry {
  createdAt: string;
}

export default function Home() {
  const [chartData, setChartData] = useState<ChartData<"bar"> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Generate 100 dummy entries with random dates in August 2025
  const generateDummyData = (): LotteryEntry[] => {
    const entries: LotteryEntry[] = [];
    for (let i = 0; i < 100; i++) {
      const day = Math.floor(Math.random() * 31) + 1; // Day 1–31
      const hour = Math.floor(Math.random() * 24);
      const minute = Math.floor(Math.random() * 60);
      const second = Math.floor(Math.random() * 60);
      const dateStr = `2025-08-${String(day).padStart(2, "0")}T${String(
        hour
      ).padStart(2, "0")}:${String(minute).padStart(2, "0")}:${String(
        second
      ).padStart(2, "0")}Z`;
      entries.push({ createdAt: dateStr });
    }
    return entries;
  };

  const dummyData = generateDummyData();

  const groupByDate = (dataArray: LotteryEntry[]) => {
    const grouped: Record<string, number> = {};

    dataArray.forEach((entry) => {
      const date = new Date(entry.createdAt).toISOString().slice(0, 10);
      grouped[date] = (grouped[date] || 0) + 1;
    });

    const labels = Object.keys(grouped).sort();
    const values = labels.map((date) => grouped[date]);

    return {
      labels,
      datasets: [
        {
          label: "Өдөр бүрийн бүртгэл",
          data: values,
          backgroundColor: "rgba(75, 192, 192, 0.6)",
          borderColor: "rgba(75, 192, 192, 1)",
          borderWidth: 1,
        },
      ],
    };
  };

  useEffect(() => {
    try {
      const chart = groupByDate(dummyData);
      setChartData(chart);
    } catch (err: any) {
      setError(err.message || "Алдаа гарлаа.");
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>
        Бүртгэлийн өдөр тутмын график
      </h2>

      {loading && <p>Ачааллаж байна...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {chartData && (
        <div style={{ maxWidth: "1000px" }}>
          <Bar data={chartData} />
        </div>
      )}
    </div>
  );
}
