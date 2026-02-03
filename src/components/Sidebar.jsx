import { Link } from 'react-router-dom';

export default function Sidebar() {
  return (
    <nav className="sidebar">
      <Link to="/" className="nav-link">📈 Dashboard</Link>
      <Link to="/barcode" className="nav-link">🏷️ Barcode Generation</Link>
    </nav>
  );
}