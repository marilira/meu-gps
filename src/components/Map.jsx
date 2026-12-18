/*
 * ARQUIVO: Map.jsx
 *
 * RESPONSABILIDADE:
 * Renderiza e controla o mapa interativo da aplicação utilizando
 * Leaflet e React Leaflet.
 *
 * FUNCIONALIDADES:
 * - Exibe o mapa utilizando os mapas do OpenStreetMap.
 * - Apresenta um marcador indicando a localização do usuário.
 * - Desenha um círculo ao redor do marcador representando a
 *   margem de precisão informada pela Geolocation API.
 * - Atualiza o centro do mapa quando novas coordenadas são recebidas.
 * - Disponibiliza controles personalizados para aumentar e diminuir
 *   o zoom e centralizar novamente a localização.
 * - Exibe uma mensagem enquanto a localização ainda não foi obtida.
 *
 * COMPONENTES E RECURSOS:
 * - MapContainer: estrutura principal do mapa.
 * - TileLayer: carrega as imagens cartográficas do OpenStreetMap.
 * - Marker: representa a posição do usuário.
 * - Circle: representa visualmente a precisão da localização.
 * - useMap: permite acessar e controlar a instância do mapa.
 * - MapUpdater: acompanha as mudanças nas coordenadas e atualiza
 *   o centro do mapa.
 * - MapControls: implementa os controles personalizados.
 * - WaitingLocation: apresenta a mensagem inicial de espera.
 *
 * PROPS:
 * - location: objeto recebido do App.jsx contendo latitude,
 *   longitude e accuracy.
 *
 * MANUTENÇÃO:
 * Alterações na aparência, nos controles, no marcador, no círculo
 * de precisão, no zoom ou no comportamento de centralização devem
 * ser feitas neste arquivo.
 *
 * OBSERVAÇÃO:
 * O MapContainer não atualiza automaticamente seu centro quando
 * recebe novas coordenadas. Por isso, o MapUpdater utiliza useMap()
 * para controlar a instância do mapa.
 */

import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Circle, useMap } from "react-leaflet";
import { MapPin, Plus, Minus, Crosshair } from "lucide-react";

import "leaflet/dist/leaflet.css";

const defaultPosition = [-7.2307, -35.8811];

function MapUpdater({ position }) {
  const map = useMap();

  const latitude = position[0];
  const longitude = position[1];

  useEffect(() => {
    map.setView([latitude, longitude], map.getZoom());
  }, [map, latitude, longitude]);

  return null;
}

function MapControls({ location }) {
  const map = useMap();

  function centerLocation() {
    if (!location) return;

    map.setView([location.latitude, location.longitude], 16);
  }

  return (
    <div className="absolute right-5 top-5 z-1000 flex flex-col gap-3">
      <div className="overflow-hidden rounded-xl bg-white shadow-lg">
        <button
          type="button"
          onClick={() => map.zoomIn()}
          aria-label="Aumentar zoom"
          className="flex h-14 w-14 cursor-pointer items-center justify-center border-b border-slate-200 text-violet-950 transition hover:bg-violet-50"
        >
          <Plus size={28} />
        </button>

        <button
          type="button"
          onClick={() => map.zoomOut()}
          aria-label="Diminuir zoom"
          className="flex h-14 w-14 cursor-pointer items-center justify-center text-violet-950 transition hover:bg-violet-50"
        >
          <Minus size={28} />
        </button>
      </div>

      <button
        type="button"
        onClick={centerLocation}
        disabled={!location}
        aria-label="Centralizar localização"
        className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-xl bg-white text-violet-900 shadow-lg transition hover:bg-violet-50 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Crosshair size={27} />
      </button>
    </div>
  );
}

function WaitingLocation() {
  return (
    <div className="pointer-events-none absolute inset-0 z-500 flex items-center justify-center p-4">
      <div className="flex max-w-sm items-center gap-4 rounded-2xl border border-white/70 bg-white/95 px-6 py-5 shadow-xl backdrop-blur-sm">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-violet-100">
          <MapPin size={26} className="text-violet-800" fill="none" />
        </div>

        <div>
          <h2 className="font-bold text-slate-900">Aguardando localização</h2>

          <p className="mt-1 text-sm text-slate-500">
            Atualize sua localização para visualizar sua posição no mapa.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Map({ location }) {
  const position = location
    ? [location.latitude, location.longitude]
    : defaultPosition;

  return (
    <div className="relative h-full min-h-0 w-full">
      <MapContainer
        center={defaultPosition}
        zoom={15}
        zoomControl={false}
        className="h-full w-full"
      >
        {location && <MapUpdater position={position} />}

        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {location && (
          <>
            <Marker position={position} />

            <Circle
              center={position}
              radius={location.accuracy}
              pathOptions={{
                color: "#6d28d9",
                weight: 2,
                fillColor: "#8b5cf6",
                fillOpacity: 0.04,
              }}
            />
          </>
        )}

        <MapControls location={location} />
      </MapContainer>

      {!location && <WaitingLocation />}
    </div>
  );
}
