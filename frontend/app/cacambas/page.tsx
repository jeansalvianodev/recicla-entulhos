'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Cabecalho } from '../../components/Cabecalho';
import { useToast } from '../../components/ToastProvider';
import { listarCacambas } from '../../lib/api';
import { Cacamba, StatusCacamba } from '../../lib/tipos';
import { formatarData } from '../../lib/formatadores';

type StatusFiltro = StatusCacamba | 'ENCERRADO' | 'VENCIDO' | 'TODAS';

export default function PaginaCacambas() {
  const [cacambas, setCacambas] = useState<Cacamba[]>([]);
  const [numeroSerie, setNumeroSerie] = useState('');
  const [status, setStatus] = useState<StatusFiltro>('TODAS');
  const [carregando, setCarregando] = useState(true);
  const { adicionarToast } = useToast();

  const carregar = async (
    numeroSerieAtual: string = numeroSerie,
    statusAtual: StatusFiltro = status
  ) => {
    try {
      setCarregando(true);
      const dados = await listarCacambas({
        numeroSerie: numeroSerieAtual.trim() || undefined,
        status: statusAtual === 'TODAS' ? undefined : statusAtual
      });
      setCacambas(dados);
    } catch (erroInterno) {
      adicionarToast({
        tipo: 'erro',
        mensagem: erroInterno instanceof Error ? erroInterno.message : 'Erro ao carregar'
      });
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    carregar();
  }, []);

  return (
    <main className="mx-auto max-w-[1100px] px-6 pt-8 pb-16">
      <Cabecalho titulo="Caçambas cadastradas" subtitulo="Controle rápido das locações" />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-[18px]">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-[15px] text-cinza-padrao">Status</span>
          {(['TODAS', 'ALUGADA', 'DISPONIVEL', 'ENCERRADO', 'VENCIDO'] as StatusFiltro[]).map(
            (item) => (
              <button
                key={item}
                className={`rounded-full border px-[18px] py-2 text-sm font-semibold transition-colors ${
                  status === item
                    ? 'border-transparent bg-verde-primario text-white'
                    : 'border-[#dfe5de] bg-white text-cinza-padrao'
                }`}
                onClick={() => {
                  setStatus(item);
                  carregar(numeroSerie, item);
                }}
              >
                {item === 'TODAS'
                  ? 'Todas'
                  : item === 'ALUGADA'
                    ? 'Alugada'
                    : item === 'DISPONIVEL'
                      ? 'Disponível'
                      : item === 'ENCERRADO'
                        ? 'Encerrado'
                        : 'Vencido'}
              </button>
            )
          )}
        </div>

        <div className="flex items-center gap-2.5 rounded-full bg-white px-4 py-2 shadow-[0_12px_24px_rgba(0,0,0,0.04)]">
          <input
            className="w-[220px] border-none bg-transparent text-sm focus:outline-none max-[700px]:w-[140px]"
            placeholder="Número de Série"
            value={numeroSerie}
            onChange={(event) => setNumeroSerie(event.target.value)}
          />
          <button className="font-semibold text-verde-primario" onClick={() => carregar()}>
            Pesquisar
          </button>
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-3">
        <Link
          href="/cacambas/nova"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-verde-primario px-6 py-3 font-semibold text-white shadow-botao transition-transform duration-200 hover:-translate-y-0.5"
        >
          Cadastrar nova caçamba
        </Link>
      </div>

      {carregando ? (
        <div className="rounded-[14px] bg-[rgba(47,122,82,0.12)] px-4 py-3 text-sm text-verde-primario">
          Carregando caçambas...
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {cacambas.map((cacamba) => {
            const dataPrevistaFim = cacamba.ultimaLocacao?.dataPrevistaFim
              ? new Date(cacamba.ultimaLocacao.dataPrevistaFim)
              : null;
            const vencida =
              cacamba.status === 'ALUGADA' &&
              dataPrevistaFim != null &&
              dataPrevistaFim.getTime() < Date.now();

            const etiqueta = vencida
              ? 'Vencido'
              : cacamba.status === 'ALUGADA'
                ? 'Alugada'
                : 'Disponível';

            const classeEtiqueta = vencida
              ? 'bg-[rgba(195,58,58,0.12)] text-vermelho'
              : cacamba.status === 'ALUGADA'
                ? 'bg-[rgba(224,180,55,0.18)] text-[#a97913]'
                : 'bg-[rgba(47,122,82,0.12)] text-verde-primario';

            return (
              <div
                key={cacamba.id}
                className="grid grid-cols-[64px_1fr_auto] items-center gap-4 rounded-[18px] bg-white px-5 py-[18px] shadow-cartao border-l-[6px] max-[700px]:grid-cols-1"
                style={{
                  borderLeftColor: vencida
                    ? '#c33a3a'
                    : cacamba.status === 'ALUGADA'
                      ? '#e0b437'
                      : '#2f7a52'
                }}
              >
                <img
                  className="h-[44px] w-16 rounded-[12px] border border-[#e3e7e1] bg-[#f7f9f6] object-cover"
                  src="/cacamba.jfif"
                  alt="Caçamba"
                />
                <div>
                  <h3 className="mb-1 text-lg text-vermelho">{cacamba.numeroSerie}</h3>
                  {cacamba.ultimaLocacao ? (
                    <>
                      <p className="text-[13px] text-cinza-padrao">
                        <strong className="font-bold text-preto">Data:</strong>{' '}
                        {formatarData(cacamba.ultimaLocacao.dataInicio)}
                      </p>
                      {cacamba.ultimaLocacao.dataPrevistaFim ? (
                        <p className="text-[13px] text-cinza-padrao">
                          <strong className="font-bold text-preto">Previsto:</strong>{' '}
                          {formatarData(cacamba.ultimaLocacao.dataPrevistaFim)}
                        </p>
                      ) : null}
                      <p className="inline-flex items-center gap-1.5 text-[13px] text-cinza-padrao">
                        <span className="inline-flex h-[14px] w-[14px] text-verde-escuro" aria-hidden>
                          <svg
                            viewBox="0 0 24 24"
                            focusable="false"
                            aria-hidden="true"
                            className="h-[14px] w-[14px] fill-current"
                          >
                            <path d="M12 2.75c-4.08 0-7.4 3.32-7.4 7.4 0 5.2 6.27 10.67 6.54 10.9.5.43 1.23.43 1.73 0 .27-.23 6.54-5.7 6.54-10.9 0-4.08-3.32-7.4-7.4-7.4zm0 10.5a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2z" />
                          </svg>
                        </span>
                        <span>
                          {cacamba.ultimaLocacao.logradouro}, {cacamba.ultimaLocacao.bairro} -{' '}
                          {cacamba.ultimaLocacao.cidade}
                        </span>
                      </p>
                    </>
                  ) : (
                    <p className="text-[13px] text-cinza-padrao">Sem locação registrada.</p>
                  )}
                </div>
                <div className="flex flex-wrap gap-3">
                  <span
                    className={`inline-flex items-center justify-center rounded-full px-3 py-1.5 text-[12px] font-bold uppercase leading-none ${
                      classeEtiqueta
                    }`}
                  >
                    {etiqueta}
                  </span>
                  <Link
                    href={`/cacambas/${cacamba.id}/editar`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#e3e7e1] text-verde-primario transition hover:bg-[#f3f6f2]"
                    aria-label="Editar caçamba"
                    title="Editar"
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
                        d="M3 21V3h10.925l-2 2H5v14h14v-6.95l2-2V21zm6-6v-4.25L19.625.125L23.8 4.4L13.25 15zM21.025 4.4l-1.4-1.4zM11 13h1.4l5.8-5.8l-.7-.7l-.725-.7L11 11.575zm6.5-6.5l-.725-.7zl.7.7z"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}

