import "./Navbar.css";


function Navbar({ titulo }) {
  return (
    <header className="navbar">
      <div className="navbar-izquierda">
        <div className="navbar-logo">📦</div>
        <h1 className="navbar-titulo">{titulo}</h1>
      </div>
      <img
        src="public/logo-inacap.png"
        alt="Logo INACAP Valparaíso"
        className="navbar-logo-institucional"
      />
    </header>
  );
}

export default Navbar;