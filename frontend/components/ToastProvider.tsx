'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';

type TipoToast = 'sucesso' | 'erro' | 'info';

type Toast = {
  id: string;
  tipo: TipoToast;
  mensagem: string;
  duracao: number;
};

type ToastPayload = {
  tipo: TipoToast;
  mensagem: string;
  duracao?: number;
};

type ToastContexto = {
  adicionarToast: (toast: ToastPayload) => void;
};

const ToastContext = createContext<ToastContexto | null>(null);

function gerarId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removerToast = useCallback((id: string) => {
    setToasts((estado) => estado.filter((toast) => toast.id !== id));
  }, []);

  const adicionarToast = useCallback(
    (toast: ToastPayload) => {
      const id = gerarId();
      const duracao = toast.duracao ?? 4000;
      setToasts((estado) => [
        ...estado,
        {
          id,
          tipo: toast.tipo,
          mensagem: toast.mensagem,
          duracao
        }
      ]);

      setTimeout(() => removerToast(id), duracao);
    },
    [removerToast]
  );

  const valor = useMemo(() => ({ adicionarToast }), [adicionarToast]);

  return (
    <ToastContext.Provider value={valor}>
      {children}
      <div
        className="fixed top-6 right-6 grid gap-3 z-[70] max-[600px]:left-3 max-[600px]:right-3"
        aria-live="polite"
        aria-atomic="true"
      >
        {toasts.map((toast) => (
          <button
            key={toast.id}
            className={`relative grid gap-2 min-w-[240px] max-w-[320px] rounded-[12px] border border-[#e7ece6] bg-white px-3.5 py-3 pb-4 text-left shadow-cartao cursor-pointer animate-toastSlideIn ${
              toast.tipo === 'sucesso'
                ? 'text-verde-escuro border-l-4 border-l-verde-primario'
                : toast.tipo === 'erro'
                  ? 'text-vermelho border-l-4 border-l-vermelho'
                  : 'text-verde-escuro border-l-4 border-l-verde-claro'
            } max-[600px]:max-w-none`}
            onClick={() => removerToast(toast.id)}
            type="button"
          >
            <span className="text-[14px] leading-[1.3] whitespace-pre-line">
              {toast.mensagem}
            </span>
            <div
              className="absolute inset-x-0 bottom-0 h-[3px] bg-current origin-left opacity-60 animate-toastBar"
              style={{ animationDuration: `${toast.duracao}ms` }}
            />
          </button>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const contexto = useContext(ToastContext);
  if (!contexto) {
    throw new Error('useToast deve ser usado dentro de ToastProvider');
  }
  return contexto;
}

