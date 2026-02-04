// import React, { useState } from "react";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   PieChart,
//   Pie,
//   Cell,
// } from "recharts";
// import { FaBarcode, FaCalendarDay } from "react-icons/fa";

// /* Dummy Data */
// const data = [
//   { date: "2026-02-01", total: 120, approved: 90, notReceived: 30 },
//   { date: "2026-02-02", total: 150, approved: 110, notReceived: 40 },
//   { date: "2026-02-03", total: 100, approved: 70, notReceived: 30 },
//   { date: "2026-02-04", total: 180, approved: 140, notReceived: 40 },
// ];

// const COLORS = ["#4CAF50", "#F44336"];

// export default function Dashboard() {
//   const [selectedDate, setSelectedDate] = useState(data[0].date);

//   const filteredData = data.find((d) => d.date === selectedDate) || data[0];

//   const pieData = [
//     { name: "Approved", value: filteredData.approved },
//     { name: "Not Received", value: filteredData.notReceived },
//   ];

//   const todayTotal = filteredData.total;
//   const monthTotal = data.reduce((sum, d) => sum + d.total, 0);

//   return (
//     <div
//       style={{
//         paddingTop: 10,
//         fontFamily: "Arial, sans-serif",
//         background: "#f4f6f8",
//         minHeight: "100vh",
//       }}
//     >
//       {/* Date Picker */}
//       <div
//         style={{
//           marginBottom: 20,
//           display: "flex",
//           alignItems: "center",
//           gap: 10,
//         }}
//       >
//         <FaCalendarDay size={20} />
//         <input
//           type="date"
//           value={selectedDate}
//           onChange={(e) => setSelectedDate(e.target.value)}
//           style={dateInput}
//         />
//       </div>

//       {/* Top Section */}
//       <div style={{ display: "flex", gap: 20, marginBottom: 30 }}>
//         {/* LEFT 25% - Cards */}
//         <div
//           style={{
//             width: "25%",
//             display: "flex",
//             flexDirection: "column",
//             justifyContent: "space-between",
//           }}
//         >
//           <div style={cardStyle}>
//             <FaBarcode size={28} />
//             <h4>Today</h4>
//             <h1>{todayTotal}</h1>
//             <p>Total Barcodes</p>
//           </div>

//           <div style={cardStyle}>
//             <FaBarcode size={28} />
//             <h4>This Month</h4>
//             <h1>{monthTotal}</h1>
//             <p>Total Barcodes</p>
//           </div>
//         </div>

//         {/* RIGHT 75% - Pie Chart */}
//         <div style={{ width: "75%" }}>
//           <div style={chartCard}>
//             <h4>Approval Ratio</h4>
//             <ResponsiveContainer width="100%" height={300}>
//               <PieChart>
//                 <Pie data={pieData} dataKey="value" outerRadius={110} label>
//                   {pieData.map((_, index) => (
//                     <Cell key={index} fill={COLORS[index]} />
//                   ))}
//                 </Pie>
//                 <Tooltip />
//               </PieChart>
//             </ResponsiveContainer>
//           </div>
//         </div>
//       </div>

//       {/* FULL WIDTH BAR CHART */}
//       <div style={chartCard}>
//         <h4>Status Overview</h4>
//         <ResponsiveContainer width="100%" height={400}>
//           <BarChart data={[filteredData]}>
//             <XAxis dataKey="date" />
//             <YAxis />
//             <Tooltip />
//             <Bar dataKey="total" fill="#2196F3" />
//             <Bar dataKey="approved" fill="#4CAF50" />
//             <Bar dataKey="notReceived" fill="#F44336" />
//           </BarChart>
//         </ResponsiveContainer>
//       </div>
//     </div>
//   );
// }

// /* Styles */
// const cardStyle = {
//   padding: 32,
//   background: "linear-gradient(135deg,#2196F3,#21CBF3)",
//   color: "#fff",
//   borderRadius: 14,
//   textAlign: "center",
// };

// const chartCard = {
//   padding: 20,
//   background: "#fff",
//   borderRadius: 14,
//   boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
// };

// const dateInput = {
//   padding: "8px 12px",
//   borderRadius: 8,
//   border: "1px solid #ccc",
// };

import React, { useState, useEffect, useRef } from "react";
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
import { FaCalendarAlt } from "react-icons/fa";
import Calendar from "../components/Calendar";

export default function Dashboard() {
  // 1. Set default to TODAY'S DATE
  const [selectedDate, setSelectedDate] = useState(
    new Date().toLocaleDateString("en-CA"),
  );
  const [showCalendar, setShowCalendar] = useState(false);
  const calendarRef = useRef(null);

  // Close calendar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (calendarRef.current && !calendarRef.current.contains(event.target)) {
        setShowCalendar(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /* Your Data Content (Stays Same) */
  const data = [
    { date: "2026-02-01", total: 1000, approved: 400, notReceived: 600 },
    { date: "2026-02-02", total: 100, approved: 60, notReceived: 40 },
    { date: "2026-02-03", total: 2000, approved: 1200, notReceived: 800 },
    { date: "2026-02-04", total: 180, approved: 180, notReceived: 0 },
  ];

  const filteredData = data.find((d) => d.date === selectedDate) || {
    total: 0,
    approved: 0,
    notReceived: 0,
  };
  const pieData = [
    { name: "Approved", value: filteredData.approved },
    { name: "Not Received", value: filteredData.notReceived },
  ];

  return (
    <div className="dashboard-container">
      {/* 2. THE DATEPICKER "PACKAGE" DESIGN */}
      <div className="datepicker-container" ref={calendarRef}>
        <div
          className="date-display-input"
          onClick={() => setShowCalendar(!showCalendar)}
        >
          <FaCalendarAlt color="#b66dff" />
          <span>{selectedDate}</span>
        </div>

        {showCalendar && (
          <Calendar
            selectedDate={selectedDate}
            onDateChange={setSelectedDate}
            onClose={() => setShowCalendar(false)}
          />
        )}
      </div>

      {/* DASHBOARD STATS */}
      <div style={{ display: "flex", gap: 20, marginBottom: 30 }}>
        <div
          style={{
            width: "30%",
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div className="stat-card card-purple">
            <p>Selected Day</p>
            <h2>{filteredData.total}</h2>
            <p style={{ fontSize: "12px", opacity: 0.8 }}>Total Barcodes</p>
          </div>
          <div className="stat-card card-blue">
            <p>This Month</p>
            <h2>{data.reduce((sum, d) => sum + d.total, 0)}</h2>
            <p style={{ fontSize: "12px", opacity: 0.8 }}>Total Barcodes</p>
          </div>
        </div>

        <div
          style={{
            width: "70%",
            background: "#fff",
            borderRadius: 10,
            padding: 20,
            boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
          }}
        >
          <h4 style={{ marginTop: 0 }}>Approval Ratio</h4>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={pieData} dataKey="value" outerRadius={80} label>
                {pieData.map((_, index) => (
                  <Cell key={index} fill={["#4CAF50", "#F44336"][index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div
        style={{
          background: "#fff",
          borderRadius: 10,
          padding: 20,
          boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
        }}
      >
        <h4>Status Overview</h4>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={[filteredData]}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="total" fill="#9a55ff" radius={[5, 5, 0, 0]} />
            <Bar dataKey="approved" fill="#07cdae" radius={[5, 5, 0, 0]} />
            <Bar dataKey="notReceived" fill="#fe7096" radius={[5, 5, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
