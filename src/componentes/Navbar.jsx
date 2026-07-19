import "./Navbar.css";

function Navbar({ totalJugadores }) {
  return (
    <nav className="navbar">
      <div className="navbar-contenedor">
        <h2> Catálogo de Jugadores</h2>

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