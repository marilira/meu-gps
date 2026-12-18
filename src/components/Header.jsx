/*
 * ARQUIVO: Header.jsx
 *
 * RESPONSABILIDADE:
 * Renderiza o cabeçalho da aplicação, apresentando a identidade
 * visual do Meu GPS e o estado atual da localização.
 *
 * FUNCIONALIDADES:
 * - Exibe o nome e a identidade visual da aplicação.
 * - Apresenta uma breve descrição do projeto.
 * - Exibe um indicador visual do estado do GPS.
 *
 * PROPS:
 * - status: recebe o estado atual da solicitação de localização.
 *
 * ESTADOS EXIBIDOS:
 * - idle: GPS inativo, aguardando solicitação.
 * - loading: localização sendo obtida.
 * - success: localização obtida com sucesso.
 * - error: não foi possível obter a localização.
 *
 * MANUTENÇÃO:
 * Modificações no título, ícones, cores, disposição dos elementos
 * e indicador de status devem ser feitas neste arquivo.
 *
 * OBSERVAÇÃO:
 * Este componente é responsável apenas pela apresentação visual.
 * A lógica de obtenção da localização permanece no App.jsx.
 */

import { MapPin, Circle } from "lucide-react";

export default function Header({ status }) {
  const isActive = status === "success";
  const isLoading = status === "loading";

  return (
    <header className="relative z-1000 flex min-h-20 flex-wrap items-center justify-between gap-4 bg-linear-to-r from-violet-900 to-purple-800 px-5 py-4 text-white shadow-md sm:px-8">
      <div className="flex items-center gap-4">
        <div className="relative flex items-center justify-center">
          <MapPin size={44} fill="white" stroke="white" strokeWidth={1.5} />

          <Circle
            size={12}
            fill="#4c1d95"
            stroke="#4c1d95"
            className="absolute left-16px top-11px"
          />
        </div>

        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Meu GPS
        </h1>

        <div className="hidden h-10 w-px bg-white/30 sm:block" />

        <p className="hidden text-lg text-white/90 sm:block">
          Descubra onde você está!
        </p>
      </div>

      <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2">
        <span
          className={`h-3 w-3 rounded-full ${
            isActive
              ? "bg-green-400"
              : isLoading
                ? "animate-pulse bg-yellow-400"
                : "bg-slate-300"
          }`}
        />

        <span className="text-sm font-semibold sm:text-base">
          {isActive
            ? "GPS Ativo"
            : isLoading
              ? "Obtendo GPS"
              : status === "error"
                ? "GPS Indisponível"
                : "GPS Inativo"}
        </span>
      </div>
    </header>
  );
}
