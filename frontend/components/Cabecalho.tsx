import Link from 'next/link';
import { Logo } from './Logo';

type CabecalhoProps = {
  titulo?: string;
  subtitulo?: string;
};

export function Cabecalho({ titulo, subtitulo }: CabecalhoProps) {
  return (
    <header className="relative mb-8 flex flex-col items-center justify-center gap-2">
      <Link
        href="/"
        className="absolute right-0 top-0 inline-flex items-center gap-2 rounded-full border border-[#e3e7e1] px-4 py-2 text-sm font-semibold text-verde-primario transition hover:bg-[#f3f6f2]"
        aria-label="Sair"
        title="Sair"
      >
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
        Sair
      </Link>
      <Logo tamanho={70} />
      {titulo ? (
        <h1 className="font-titulo text-[28px] text-verde-primario">{titulo}</h1>
      ) : null}
      {subtitulo ? <p className="text-[15px] text-cinza-padrao">{subtitulo}</p> : null}
    </header>
  );
}
