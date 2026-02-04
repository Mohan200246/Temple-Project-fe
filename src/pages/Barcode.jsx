// import React, { useState } from "react";
// import { QRCodeCanvas } from "qrcode.react";
// import { FaQrcode, FaPrint } from "react-icons/fa";

// export default function Barcode() {
//   const [latestSerial] = useState(1000); // dummy latest serial
//   const [count, setCount] = useState("");
//   const [serials, setSerials] = useState([]);

//   const generateSerials = () => {
//     const qty = Number(count);
//     if (!qty || qty <= 0) {
//       alert("Enter valid number");
//       return;
//     }

//     const arr = [];
//     for (let i = 1; i <= qty; i++) {
//       arr.push(latestSerial + i);
//     }
//     setSerials(arr);
//   };

//   const handlePrint = () => {
//     window.print();
//   };

//   return (
//     <div style={styles.page}>
//       {/* Latest Serial Card */}
//       <div style={styles.card}>
//         <p style={{ marginTop: 1 }}>
//           <FaQrcode size={20} /> Latest Serial No: {latestSerial}
//         </p>
//       </div>

//       {/* Controls */}
//       <div style={styles.controls}>
//         <input
//           type="number"
//           placeholder="How many serials?"
//           value={count}
//           onChange={(e) => setCount(e.target.value)}
//           style={styles.input}
//         />
//         <button onClick={generateSerials} style={styles.btn}>
//           Generate
//         </button>
//       </div>

//       {/* QR Codes */}
//       {serials.length > 0 && (
//         <>
//           <div className="print-area">
//             <div style={styles.qrGrid}>
//               {serials.map((s) => (
//                 <div key={s} style={styles.qrBox}>
//                   <QRCodeCanvas value={s.toString()} size={80} />
//                   <div style={styles.serialText}>{s}</div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <button onClick={handlePrint} style={styles.printBtn}>
//             <FaPrint /> Print
//           </button>
//         </>
//       )}

//       {/* Print Styling */}
//       <style>{`
//         @media print {
//           body * {
//             visibility: hidden;
//           }
//           .print-area, .print-area * {
//             visibility: visible;
//           }
//           .print-area {
//             position: absolute;
//             left: 0;
//             top: 0;w
//             width: 58mm;
//           }
//         }
//       `}</style>
//     </div>
//   );
// }

// const styles = {
//   page: {
//     paddingTop: 10,
//     fontFamily: "Arial, sans-serif",
//     background: "#f4f6f8",
//     minHeight: "100vh",
//   },
//   card: {
//     background: "white",
//     color: "black",
//     padding: 12,
//     borderRadius: 10,
//     width: 220,
//     textAlign: "center",
//     marginBottom: 20,
//   },
//   controls: {
//     display: "flex",
//     gap: 10,
//     marginBottom: 20,
//   },
//   input: {
//     padding: 10,
//     fontSize: 16,
//     width: "100%",
//     borderRadius: 8,
//   },
//   btn: {
//     padding: "10px 20px",
//     background: "#4caf50",
//     color: "#fff",
//     border: "none",
//     cursor: "pointer",
//     fontSize: 15,
//     borderRadius: 8,
//   },
// printBtn: {
//   marginTop: 30,
//   padding: "12px 25px",
//   background: "#000",
//   color: "#fff",
//   border: "none",
//   cursor: "pointer",
//   fontSize: 16,
//   borderRadius: 8,

//   display: "block",
//   marginLeft: "auto",
//   marginRight: "auto",
// },

//   qrGrid: {
//     display: "grid",
//     gridTemplateColumns: "repeat(5, 1fr)",
//     gap: 10,
//   },
//   qrBox: {
//     textAlign: "center",
//   },
//   serialText: {
//     fontSize: 12,
//     marginTop: 4,
//   },
// };


import React, { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { FaQrcode, FaPrint } from "react-icons/fa";

export default function Barcode() {
  const [latestSerial] = useState(1000);
  const [count, setCount] = useState("");
  const [serials, setSerials] = useState([]);

  const generateSerials = () => {
    const qty = Number(count);
    if (!qty || qty <= 0) return alert("Enter valid number");
    setSerials(Array.from({ length: qty }, (_, i) => latestSerial + i + 1));
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 }}>
        <div style={{ background: 'white', padding: '15px 25px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          <FaQrcode color="#b66dff" /> <strong>Latest Serial:</strong> {latestSerial}
        </div>
        
        <div style={{ display: 'flex', gap: 10 }}>
          <input 
            type="number" 
            placeholder="Qty to generate" 
            value={count} 
            onChange={(e) => setCount(e.target.value)} 
            style={inputStyle} 
          />
          <button onClick={generateSerials} style={btnStyle}>Generate</button>
        </div>
      </div>

      {serials.length > 0 && (
        <>
          <div className="print-area" style={gridStyle}>
            {serials.map((s) => (
              <div key={s} className="qr-label">
                {/* <div style={{fontSize: '9px', fontWeight: 'bold'}}>Snacks Shop</div>
                <div style={{fontSize: '7px'}}>Product: Biscuits</div> */}
                <QRCodeCanvas value={s.toString()} size={55} marginSize={1} />
                <div style={{fontSize: '8px', marginTop: 2}}>Serial No: {s}</div>
              </div>
            ))}
          </div>
          <button onClick={() => window.print()} style={printBtnStyle}>
            <FaPrint /> Print
          </button>
        </>
      )}
    </div>
  );
}

/* Updated Styles for Barcode Page */
const inputStyle = { background: 'white', padding: '15px 25px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' };
const btnStyle = { padding: '12px 25px', background: '#b66dff', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' };
const printBtnStyle = { display: 'block', margin: '40px auto', padding: '15px 40px', background: '#1c2125', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer' };
const gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, 132px)', gap: '15px' }; // 132px is approx 35mm