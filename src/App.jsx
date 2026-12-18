import { useState } from "react"

function App() {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState("");

  function getLocation() {
    if (!navigator.geolocation) {
      setError("Geolocalização não suportada pelo navegador.")
      return;
    }

    navigator.geolocation.getCurrentPosition(
      /* função a ser executada quando a localização é obtida */
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;

        setLocation({
          latitude, 
          longitude,
          accuracy,
        });

        setError("");
      },
      /* função a ser executada quando acontece algum erro */
      (error) => {
        setError(error.message);
      },
      /* configurações */
      {enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  }

  return (
    <main>
      <h1>Meu GPS</h1>

      <button onClick={getLocation}>
        Obter Localização
      </button>

      {error && <p>Erro: {error}</p>}

      {location && (
        <section>
          <p>Latitude: {location.latitude}</p>
          <p>Longitude: {location.longitude}</p>
          <p>Precisão: ± {location.accuracy} metros</p>
        </section>
      )}
    </main>
  )
}

export default App;