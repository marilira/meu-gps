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
