/*
 * ARQUIVO: GPSStatus.jsx
 *
 * RESPONSABILIDADE:
 * Apresenta informações sobre o estado atual da obtenção
 * da localização do usuário.
 *
 * FUNCIONALIDADES:
 * - Informa quando o aplicativo está aguardando uma localização.
 * - Indica quando uma solicitação está em andamento.
 * - Confirma quando a localização foi obtida com sucesso.
 * - Apresenta mensagens de erro quando a solicitação falha.
 *
 * PROPS:
 * - status: estado atual da solicitação de localização.
 * - error: mensagem de erro recebida do App.jsx.
 *
 * ESTADOS TRATADOS:
 * - idle: aguardando solicitação.
 * - loading: obtendo localização.
 * - success: localização obtida.
 * - error: falha na obtenção da localização.
 *
 * MANUTENÇÃO:
 * Modificações nas mensagens, ícones, cores e indicadores visuais
 * de status devem ser feitas neste arquivo.
 *
 * OBSERVAÇÃO:
 * O componente não controla a Geolocation API. Ele apenas
 * apresenta visualmente o resultado da lógica do App.jsx.
 */

import { Radio, CircleCheck, CircleAlert, LoaderCircle } from "lucide-react";

export default function GPSStatus({ status, error }) {
  const statusInfo = {
    idle: {
      title: "Status do GPS",
      message: "Aguardando sua localização.",
      description: "Clique em atualizar localização para começar.",
      icon: Radio,
    },
    loading: {
      title: "Status do GPS",
      message: "Obtendo localização...",
      description: "Aguarde enquanto identificamos sua posição.",
      icon: LoaderCircle,
    },
    success: {
      title: "Status do GPS",
      message: "Localização obtida com sucesso!",
      description: "Sua posição foi identificada com precisão.",
      icon: CircleCheck,
    },
    error: {
      title: "Status do GPS",
      message: "Não foi possível obter a localização.",
      description: error || "Tente novamente.",
      icon: CircleAlert,
    },
  };

  const current = statusInfo[status] || statusInfo.idle;
  const Icon = current.icon;

  return (
    <section className="flex items-center gap-4 rounded-2xl border border-white/70 bg-white/95 p-5 shadow-lg backdrop-blur-sm">
      <Icon
        size={42}
        className={`shrink-0 text-violet-800 ${
          status === "loading" ? "animate-spin" : ""
        }`}
      />

      <div className="min-w-0">
        <h2 className="mb-1 text-lg font-bold text-slate-900">
          {current.title}
        </h2>

        <p
          className={`mb-1 w-fit rounded-lg px-3 py-1 text-sm font-semibold ${
            status === "success"
              ? "bg-green-100 text-green-800"
              : status === "error"
                ? "bg-red-100 text-red-800"
                : "bg-violet-100 text-violet-800"
          }`}
        >
          {current.message}
        </p>

        <p className="text-sm text-slate-700">
          {current.description}
        </p>
      </div>
    </section>
  );
}

