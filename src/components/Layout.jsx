// import Header from './Header';
// import Sidebar from './Sidebar';

// export default function Layout({ children }) {
//   return (
//     <div>
//       <Header />
//       <div className="layout-wrapper">
//         <Sidebar />
//         <main className="main-content">
//           {children}
//         </main>
//       </div>
//     </div>
//   );
// }

// Layout.js
import Header from './Header';
import Sidebar from './Sidebar';
export default function Layout({ children }) {
  return (
    <div>
      <Header />
      <div className="layout-wrapper">
        <Sidebar />
        <main className="main-content">{children}</main>
      </div>
    </div>
  );
}