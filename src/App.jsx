import { useState } from "react";
import Map from "./components/Map";

function App() {
  const [location, setLocation] = useState(null);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  function getLocation() {
    if (!navigator.geolocation) {
      setStatus("error");
      setError("Geolocalização não suportada pelo navegador.");
      return;
    }

    setStatus("loading");
    setError("");

    navigator.geolocation.getCurrentPosition(
      /* função a ser executada quando a localização é obtida */
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;

        setLocation({
          latitude,
          longitude,
          accuracy,
          updatedAt: new Date(),
        });

        setStatus("success");
      },
      /* função a ser executada quando acontece algum erro */
      (error) => {
        setStatus("error");
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setError("Permissão de localização negada.");
            break;

          case error.POSITION_UNAVAILABLE:
            setError("Localização indisponível.");
            break;

          case error.TIMEOUT:
            setError("Tempo limite para obter localização excedido.");
            break;

          default:
            setError(
              `Não foi possível obter sua localização. ${error.message}`,
            );
        }
      },
      /* configurações */
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
    );
  }

  return (
    <main>
      <h1>Meu GPS</h1>

      <p>
        Status: {status === "idle" && "Aguardando localização"}
        {status === "loading" && "Obtendo localização..."}
        {status === "success" && "GPS ativo"}
        {status === "error" && "Erro na localização"}
      </p>

      <button onClick={getLocation} disabled={status === "loading"}>
        {status === "loading"
          ? "Atualizando..."
          : "Atualizar localização"}
      </button>

      <Map location={location} />

      {error && <p>Erro: {error}</p>}

      {location && (
        <section>
          <p>Latitude: {location.latitude}</p>
          <p>Longitude: {location.longitude}</p>
          <p>Precisão: ± {location.accuracy} metros</p>

          <p>
            Última atualização:{" "}
            {location.updatedAt.toLocaleTimeString()}
          </p>
        </section>
      )}
    </main>
  );
}

export default App;
