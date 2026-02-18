'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Cabecalho } from '../../../../components/Cabecalho';
import { useToast } from '../../../../components/ToastProvider';
import { listarHistoricoCacamba } from '../../../../lib/api';
import { Locacao } from '../../../../lib/tipos';
import { formatarData } from '../../../../lib/formatadores';

export default function PaginaHistoricoCacamba() {
  const params = useParams();
  const id = params?.id as string;
  const [locacoes, setLocacoes] = useState<Locacao[]>([]);
  const [carregando, setCarregando] = useState(true);
  const { adicionarToast } = useToast();

  const carregar = async () => {
    try {
      setCarregando(true);
      const dados = await listarHistoricoCacamba(id);
      setLocacoes(dados);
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
    if (id) {
      carregar();
    }
  }, [id]);

  return (
    <main className="mx-auto max-w-[1100px] px-6 pt-8 pb-16">
      <Cabecalho titulo="Histórico de aluguéis" subtitulo="Todas as locações da caçamba" />
      <div className="rounded-[22px] bg-white p-8 shadow-cartao">
        {carregando ? (
          <div className="rounded-[14px] bg-[rgba(47,122,82,0.12)] px-4 py-3 text-sm text-verde-primario">
            Carregando histórico...
          </div>
        ) : (
          <div className="grid gap-3">
            {locacoes.length === 0 ? (
              <div className="rounded-[14px] bg-[rgba(47,122,82,0.12)] px-4 py-3 text-sm text-verde-primario">
                Nenhuma locação encontrada.
              </div>
            ) : (
              locacoes.map((locacao) => (
                <div key={locacao.id} className="rounded-[16px] bg-white px-5 py-4 shadow-cartao">
                  <p className="text-sm text-cinza-padrao">
                    <strong className="text-preto">Início:</strong> {formatarData(locacao.dataInicio)}
                  </p>
                  {locacao.dataPrevistaFim ? (
                    <p className="text-sm text-cinza-padrao">
                      <strong className="text-preto">Previsto:</strong>{' '}
                      {formatarData(locacao.dataPrevistaFim)}
                    </p>
                  ) : null}
                  <p className="text-sm text-cinza-padrao">
                    <strong className="text-preto">Fim:</strong> {formatarData(locacao.dataFim ?? null)}
                  </p>
                  <p className="text-sm text-cinza-padrao">
                    <strong className="text-preto">Endereço:</strong> {locacao.logradouro}, {locacao.bairro} -{' '}
                    {locacao.cidade}
                  </p>
                </div>
              ))
            )}
          </div>
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={`/cacambas/${id}/editar`}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[rgba(47,122,82,0.3)] px-[18px] py-[10px] font-semibold text-verde-primario"
          >
            Voltar
          </Link>
        </div>
      </div>
    </main>
  );
}

