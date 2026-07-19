import "./JugadorCard.css";

function JugadorCard({ jugador }) {
  // Imagen de respaldo si la API no envía una foto
  const imagen =
    jugador.photoUrl || "https://via.placeholder.com/200x250?text=Sin+Imagen";

  return (
    <div className="jugador-card">
      <img
        src={imagen}
        alt={jugador.name}
        onError={(e) => {
          e.target.src =
            "https://via.placeholder.com/200x250?text=Sin+Imagen";
        }}
      />

      <h2>{jugador.name}</h2>

      <p><strong>Club:</strong> {jugador.currentClub}</p>

      <p><strong>Selección:</strong> {jugador.nationalTeam}</p>

      <p><strong>Posición:</strong> {jugador.position}</p>

      <p><strong>Número:</strong> {jugador.number}</p>

      <p><strong>Edad:</strong> {jugador.age}</p>
    </div>
  );
}

export default JugadorCard;