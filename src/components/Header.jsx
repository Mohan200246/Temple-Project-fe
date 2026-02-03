import logo from '../assets/logo.png';

export default function Header() {
  return (
    <header className="header">
      <div className="brand">Temple Project</div>
      <img src={logo} alt="Logo" className="header-logo" />
    </header>
  );
}