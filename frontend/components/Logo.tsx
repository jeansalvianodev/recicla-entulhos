type LogoProps = {
  tamanho?: number;
  exibirTexto?: boolean;
};

export function Logo({ tamanho = 72, exibirTexto = true }: LogoProps) {
  return (
    <div className="flex flex-col items-center gap-2">
      <svg
        width={tamanho}
        height={tamanho}
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <rect x="18" y="26" width="44" height="44" rx="6" fill="#2f7a52" />
        <rect x="26" y="34" width="8" height="28" rx="3" fill="#ffffff" />
        <rect x="46" y="34" width="8" height="28" rx="3" fill="#ffffff" />
        <rect x="12" y="18" width="56" height="10" rx="4" fill="#2f7a52" />
        <rect x="28" y="10" width="24" height="10" rx="4" fill="#2f7a52" />
      </svg>
      {exibirTexto ? (
        <div className="flex gap-1.5 font-bold tracking-[0.08em]">
          <span className="text-vermelho">RECICLA</span>
          <span className="text-verde-primario">ENTULHOS</span>
        </div>
      ) : null}
    </div>
  );
}

