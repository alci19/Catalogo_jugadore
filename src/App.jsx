import { useState } from "react";

import Navbar from "./components/Navbar";
import Header from "./components/Header";
import JugadorList from "./components/JugadorList";
import Footer from "./components/Footer";

function App() {
  // Estado para el contador de jugadores
  const [totalJugadores, setTotalJugadores] = useState(null);

  return (
    <>
      <Navbar totalJugadores={totalJugadores} />

      <Header />

      <JugadorList onCargados={setTotalJugadores} />

      <Footer />
    </>
  );
}

export default App;
