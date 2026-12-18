/*
 * ARQUIVO: LocationInfo.jsx
 *
 * RESPONSABILIDADE:
 * Exibe as informações geográficas da localização obtida pelo
 * dispositivo.
 *
 * INFORMAÇÕES APRESENTADAS:
 * - Latitude: coordenada geográfica norte-sul.
 * - Longitude: coordenada geográfica leste-oeste.
 * - Precisão: margem de erro aproximada informada pelo navegador,
 *   representada em metros.
 *
 * PROPS:
 * - location: objeto recebido do App.jsx contendo latitude,
 *   longitude e accuracy.
 *
 * COMPORTAMENTO:
 * Enquanto não existe uma localização disponível, apresenta
 * valores temporários indicando que os dados ainda não foram obtidos.
 *
 * MANUTENÇÃO:
 * Modificações na apresentação das coordenadas, precisão,
 * formatação numérica, ícones e organização das informações
 * devem ser feitas neste arquivo.
 *
 * OBSERVAÇÃO:
 * Este componente não solicita nem calcula a localização.
 * Apenas apresenta os dados recebidos através das props.
 */

import { MapPin } from "lucide-react";

export default function LocationInfo({ location }) {
  return (
    <section className="rounded-2xl border border-white/70 bg-white/95 p-5 shadow-lg backdrop-blur-sm">
      <h2 className="mb-4 flex items-center gap-3 text-lg font-bold text-slate-900">
        <MapPin size={26} fill="none" stroke="#5b21b6" strokeWidth={2.5} />
        Suas Coordenadas
      </h2>

      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <span className="text-base text-slate-700">Latitude:</span>
          <strong className="text-lg text-violet-800">
            {location ? location.latitude.toFixed(4) : "--"}
          </strong>
        </div>

        <div className="flex items-center justify-between gap-4">
          <span className="text-base text-slate-700">Longitude:</span>
          <strong className="text-lg text-violet-800">
            {location ? location.longitude.toFixed(4) : "--"}
          </strong>
        </div>
      </div>
    </section>
  );
}
