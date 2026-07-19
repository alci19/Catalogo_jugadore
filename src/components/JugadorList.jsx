import { useEffect, useState } from "react";
import JugadorCard from "./JugadorCard";
import "./JugadorList.css";

// Endpoint de la API
const URL_API = "https://jugadores.up.railway.app/players";

function JugadorList({ onCargados }) {
  const [jugadores, setJugadores] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(URL_API)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Error al cargar los jugadores");
        }
        return response.json();
      })
      .then((data) => {
        setJugadores(data.data);
        onCargados(data.data.length);
        setCargando(false);
      })
      .catch((error) => {
        setError(error.message);
        setCargando(false);
      });
  }, [onCargados]);

  if (cargando) {
    return (
      <div className="mensaje mensaje--cargando">
        <span className="spinner" aria-hidden="true"></span>
        <h2>Cargando jugadores...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mensaje mensaje--error">
        <h2>{error}</h2>
      </div>
    );
  }

  if (jugadores.length === 0) {
    return (
      <div className="mensaje mensaje--vacio">
        <h2>No hay jugadores disponibles.</h2>
      </div>
    );
  }

  return (
    <main className="jugador-list">
      {jugadores.map((jugador) => (
        <JugadorCard key={jugador.id} jugador={jugador} />
      ))}
    </main>
  );
}

export default JugadorList;
