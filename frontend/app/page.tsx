import Link from 'next/link';
import { Logo } from '../components/Logo';

export default function PaginaLogin() {
  return (
    <main className="mx-auto max-w-[1100px] px-6 pt-8 pb-16">
      <div className="mx-auto w-[min(420px,92vw)] rounded-[22px] bg-white px-9 py-10 shadow-cartao">
        <div className="mb-8 flex flex-col items-center justify-center gap-2">
          <Logo tamanho={78} />
          <h1 className="font-titulo text-[28px] text-verde-primario">Entre com sua conta</h1>
        </div>
        <form className="grid gap-[18px]">
          <div>
            <label className="mb-1.5 block text-[13px] font-semibold text-verde-escuro">
              Usuário
            </label>
            <input
              className="w-full rounded-[14px] border border-[#e3e7e1] bg-[#f7f9f6] px-4 py-3.5 text-sm focus:border-verde-claro focus:outline-none focus:ring-2 focus:ring-[rgba(47,122,82,0.25)]"
              placeholder="E-mail de acesso"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[13px] font-semibold text-verde-escuro">
              Senha
            </label>
            <input
              className="w-full rounded-[14px] border border-[#e3e7e1] bg-[#f7f9f6] px-4 py-3.5 text-sm focus:border-verde-claro focus:outline-none focus:ring-2 focus:ring-[rgba(47,122,82,0.25)]"
              type="password"
              placeholder="******"
            />
          </div>
          <Link
            href="/cacambas"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-verde-primario px-6 py-3 font-semibold text-white shadow-botao transition-transform duration-200 hover:-translate-y-0.5"
          >
            Entrar
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path
                fill="currentColor"
                d="M12 21v-2h7V5h-7V3h7q.825 0 1.413.588T21 5v14q0 .825-.587 1.413T19 21zm-2-4l-1.375-1.45l2.55-2.55H3v-2h8.175l-2.55-2.55L10 7l5 5z"
              />
            </svg>
          </Link>
        </form>
      </div>
    </main>
  );
}

