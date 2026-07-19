import "./Navbar.css";

function Navbar({ totalJugadores }) {
  return (
    <nav className="navbar">
      <div className="navbar-contenedor">

        {/* Contador de jugadores */}
        <span>
          {totalJugadores > 0
            ? `${totalJugadores} jugadores`
            : "Cargando..."}
        </span>
      </div>
    </nav>
  );
}

export default Navbar;