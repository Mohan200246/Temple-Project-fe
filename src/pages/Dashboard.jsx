import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { FaBarcode, FaCalendarDay } from "react-icons/fa";

/* Dummy Data */
const data = [
  { date: "2026-02-01", total: 120, approved: 90, notReceived: 30 },
  { date: "2026-02-02", total: 150, approved: 110, notReceived: 40 },
  { date: "2026-02-03", total: 100, approved: 70, notReceived: 30 },
  { date: "2026-02-04", total: 180, approved: 140, notReceived: 40 },
];

const COLORS = ["#4CAF50", "#F44336"];

export default function Dashboard() {
  const [selectedDate, setSelectedDate] = useState(data[0].date);

  const filteredData = data.find((d) => d.date === selectedDate) || data[0];

  const pieData = [
    { name: "Approved", value: filteredData.approved },
    { name: "Not Received", value: filteredData.notReceived },
  ];

  const todayTotal = filteredData.total;
  const monthTotal = data.reduce((sum, d) => sum + d.total, 0);

  return (
    <div
      style={{
        paddingTop: 10,
        fontFamily: "Arial, sans-serif",
        background: "#f4f6f8",
        minHeight: "100vh",
      }}
    >
      {/* Date Picker */}
      <div
        style={{
          marginBottom: 20,
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <FaCalendarDay size={20} />
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          style={dateInput}
        />
      </div>

      {/* Top Section */}
      <div style={{ display: "flex", gap: 20, marginBottom: 30 }}>
        {/* LEFT 25% - Cards */}
        <div
          style={{
            width: "25%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={cardStyle}>
            <FaBarcode size={28} />
            <h4>Today</h4>
            <h1>{todayTotal}</h1>
            <p>Total Barcodes</p>
          </div>

          <div style={cardStyle}>
            <FaBarcode size={28} />
            <h4>This Month</h4>
            <h1>{monthTotal}</h1>
            <p>Total Barcodes</p>
          </div>
        </div>

        {/* RIGHT 75% - Pie Chart */}
        <div style={{ width: "75%" }}>
          <div style={chartCard}>
            <h4>Approval Ratio</h4>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={pieData} dataKey="value" outerRadius={110} label>
                  {pieData.map((_, index) => (
                    <Cell key={index} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* FULL WIDTH BAR CHART */}
      <div style={chartCard}>
        <h4>Status Overview</h4>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={[filteredData]}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="total" fill="#2196F3" />
            <Bar dataKey="approved" fill="#4CAF50" />
            <Bar dataKey="notReceived" fill="#F44336" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* Styles */
const cardStyle = {
  padding: 32,
  background: "linear-gradient(135deg,#2196F3,#21CBF3)",
  color: "#fff",
  borderRadius: 14,
  textAlign: "center",
};

const chartCard = {
  padding: 20,
  background: "#fff",
  borderRadius: 14,
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
};

const dateInput = {
  padding: "8px 12px",
  borderRadius: 8,
  border: "1px solid #ccc",
};
