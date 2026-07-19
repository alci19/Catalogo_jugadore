import "./JugadorCard.css";

// Imagen de respaldo como SVG embebido: no depende de internet ni de
// servicios externos que puedan estar caídos.
const IMAGEN_RESPALDO =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="180" height="220">
      <rect width="100%" height="100%" fill="#cbd5e1"/>
      <text x="50%" y="50%" font-family="Arial" font-size="16"
            fill="#1e293b" text-anchor="middle" dominant-baseline="middle">
        Sin imagen
      </text>
    </svg>
  `);

function JugadorCard({ jugador }) {
  // Imagen de respaldo si la API no envía una foto
  const imagen = jugador.photoUrl || IMAGEN_RESPALDO;

  return (
    <div className="jugador-card">
      <img
        src={imagen}
        alt={jugador.name || "Jugador sin nombre"}
        onError={(e) => {
          e.target.onerror = null; // evita bucles si el respaldo también fallara
          e.target.src = IMAGEN_RESPALDO;
        }}
      />

      <h2>{jugador.name || "Nombre no disponible"}</h2>

      <p><strong>Club:</strong> {jugador.currentClub || "—"}</p>

      <p><strong>Selección:</strong> {jugador.nationalTeam || "—"}</p>

      <p><strong>Posición:</strong> {jugador.position || "—"}</p>

      <p><strong>Número:</strong> {jugador.number ?? "—"}</p>

      <p><strong>Edad:</strong> {jugador.age ?? "—"}</p>
    </div>
  );
}

export default JugadorCard;
