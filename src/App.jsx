/*
 * ARQUIVO: App.jsx
 *
 * RESPONSABILIDADE:
 * Componente principal da aplicação Meu GPS. Coordena os demais
 * componentes, controla os estados da aplicação e gerencia a
 * obtenção da localização do usuário.
 *
 * FUNCIONALIDADES:
 * - Solicita a localização do usuário através da Geolocation API.
 * - Armazena latitude, longitude, precisão e horário da atualização.
 * - Controla os estados de carregamento, sucesso e erro.
 * - Trata os possíveis erros retornados pela Geolocation API.
 * - Consulta o serviço Nominatim para identificar a cidade
 *   correspondente às coordenadas obtidas.
 * - Distribui as informações de localização para os componentes.
 * - Organiza a estrutura geral da interface, incluindo cabeçalho,
 *   mapa, informações de localização e rodapé.
 *
 * ESTADOS PRINCIPAIS:
 * - location: objeto com latitude, longitude, accuracy e updatedAt.
 * - status: indica a situação da solicitação de localização.
 * - error: armazena a mensagem de erro, quando houver.
 * - city: armazena o nome da cidade identificada.
 *
 * APIs E SERVIÇOS:
 * - Geolocation API: obtém as coordenadas do dispositivo.
 * - Nominatim: converte coordenadas geográficas em informações
 *   de endereço através de geocodificação reversa.
 *
 * MANUTENÇÃO:
 * Modificações relacionadas à obtenção da localização, tratamento
 * de erros, identificação da cidade e distribuição dos dados
 * entre os componentes devem ser feitas neste arquivo.
 */

import { useState } from "react";
import { RefreshCw, MapPin, Crosshair, Clock } from "lucide-react";

import Header from "./components/Header";
import Map from "./components/Map";
import LocationInfo from "./components/LocationInfo";
import GPSStatus from "./components/GPSStatus";

function App() {
  const [location, setLocation] = useState(null);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [city, setCity] = useState("");

  function getLocation() {
    if (!navigator.geolocation) {
      setStatus("error");
      setError("Geolocalização não suportada pelo navegador.");
      return;
    }

    setStatus("loading");
    setError("");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;

        setLocation({
          latitude,
          longitude,
          accuracy,
          updatedAt: new Date(),
        });

        setCity("Buscando cidade...");

        fetch(
          `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&accept-language=pt-BR`,
        )
          .then((response) => {
            if (!response.ok) {
              throw new Error("Erro ao buscar cidade");
            }

            return response.json();
          })
          .then((data) => {
            const address = data.address;

            const detectedCity =
              address.city ||
              address.town ||
              address.village ||
              address.municipality;

            setCity(detectedCity || "Cidade não identificada");
          })
          .catch(() => {
            setCity("Não foi possível identificar a cidade");
          });

        setStatus("success");
      },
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
            setError("Não foi possível obter sua localização.");
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      },
    );
  }

  return (
    <main className="flex h-screen min-h-600px flex-col overflow-hidden bg-slate-100">
      <Header status={status} />

      <section className="relative min-h-0 flex-1">
        <Map location={location} />

        <div className="absolute left-4 top-4 z-500 w-[calc(100%-2rem)] max-w-sm">
          <LocationInfo location={location} />
        </div>

        <div className="absolute bottom-4 left-4 z-500 w-[calc(100%-2rem)] max-w-md">
          <GPSStatus status={status} error={error} />
        </div>

        <button
          onClick={getLocation}
          disabled={status === "loading"}
          className="absolute bottom-4 right-4 z-500 flex cursor-pointer items-center gap-3 rounded-2xl bg-violet-800 px-5 py-4 font-semibold text-white shadow-lg transition hover:bg-violet-900 disabled:cursor-not-allowed disabled:opacity-70"
        >
          <RefreshCw
            size={22}
            className={status === "loading" ? "animate-spin" : ""}
          />
          <span className="hidden sm:inline">
            {status === "loading" ? "Atualizando..." : "Atualizar Localização"}
          </span>
          <span className="sm:hidden">Atualizar</span>
        </button>
      </section>

      <footer className="grid grid-cols-1 gap-4 border-t border-violet-100 bg-violet-50 px-5 py-4 sm:grid-cols-3 sm:px-8">
        <div className="flex items-center gap-3">
          <MapPin size={30} className="shrink-0 text-violet-800" />
          <div>
            <p className="text-sm text-slate-600">Localização</p>
            <p className="font-semibold text-slate-900">
              {location ? city || "Cidade não identificada" : "Aguardando GPS"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 sm:border-x sm:border-violet-200 sm:px-8">
          <Crosshair size={30} className="shrink-0 text-violet-800" />
          <div>
            <p className="text-sm text-slate-600">Precisão</p>
            <p className="font-semibold text-slate-900">
              {location ? `± ${Math.round(location.accuracy)} metros` : "--"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Clock size={30} className="shrink-0 text-violet-800" />
          <div>
            <p className="text-sm text-slate-600">Última atualização</p>
            <p className="font-semibold text-slate-900">
              {location
                ? location.updatedAt.toLocaleString("pt-BR")
                : "Nenhuma atualização"}
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default App;
