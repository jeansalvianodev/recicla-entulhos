'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { Cabecalho } from '../../../../components/Cabecalho';
import { useToast } from '../../../../components/ToastProvider';
import { atualizarCacamba, buscarCacamba, encerrarLocacao, excluirCacamba } from '../../../../lib/api';
import { Cacamba } from '../../../../lib/tipos';

export default function PaginaEditarCacamba() {
  const params = useParams();
  const id = params?.id as string;
  const router = useRouter();
  const [cacamba, setCacamba] = useState<Cacamba | null>(null);
  const [numeroSerie, setNumeroSerie] = useState('');
  const [cor, setCor] = useState('');
  const [salvando, setSalvando] = useState(false);
  const [encerrando, setEncerrando] = useState(false);
  const [excluindo, setExcluindo] = useState(false);
  const [confirmarExclusao, setConfirmarExclusao] = useState(false);
  const { adicionarToast } = useToast();
  const acoesRef = useRef<HTMLDetailsElement | null>(null);

  const carregar = async () => {
    try {
      const dados = await buscarCacamba(id);
      setCacamba(dados);
      setNumeroSerie(dados.numeroSerie);
      setCor(dados.cor);
    } catch (erroInterno) {
      adicionarToast({
        tipo: 'erro',
        mensagem: erroInterno instanceof Error ? erroInterno.message : 'Erro ao carregar'
      });
    }
  };

  useEffect(() => {
    if (id) {
      carregar();
    }
  }, [id]);

  const salvar = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      setSalvando(true);
      const atualizado = await atualizarCacamba(id, {
        numeroSerie: numeroSerie.trim(),
        cor: cor.trim()
      });
      setCacamba(atualizado);
      adicionarToast({ tipo: 'sucesso', mensagem: 'Caçamba atualizada com sucesso.' });
    } catch (erroInterno) {
      adicionarToast({
        tipo: 'erro',
        mensagem: erroInterno instanceof Error ? erroInterno.message : 'Erro ao salvar'
      });
    } finally {
      setSalvando(false);
    }
  };

  const finalizarLocacao = async () => {
    if (!cacamba?.ultimaLocacao?.id) {
      return;
    }

    try {
      setEncerrando(true);
      await encerrarLocacao(cacamba.ultimaLocacao.id);
      await carregar();
      adicionarToast({ tipo: 'sucesso', mensagem: 'Locação finalizada com sucesso.' });
      if (acoesRef.current) {
        acoesRef.current.open = false;
      }
    } catch (erroInterno) {
      adicionarToast({
        tipo: 'erro',
        mensagem: erroInterno instanceof Error ? erroInterno.message : 'Erro ao finalizar locação'
      });
    } finally {
      setEncerrando(false);
    }
  };

  const solicitarExclusao = () => {
    if (!cacamba) {
      return;
    }

    if (acoesRef.current) {
      acoesRef.current.open = false;
    }
    setConfirmarExclusao(true);
  };

  const confirmarExclusaoAgora = async () => {
    if (!cacamba) {
      return;
    }
    try {
      setExcluindo(true);
      await excluirCacamba(cacamba.id);
      adicionarToast({ tipo: 'sucesso', mensagem: 'Caçamba excluída com sucesso.' });
      router.push('/cacambas');
    } catch (erroInterno) {
      adicionarToast({
        tipo: 'erro',
        mensagem: erroInterno instanceof Error ? erroInterno.message : 'Erro ao excluir'
      });
    } finally {
      setExcluindo(false);
    }
  };

  return (
    <main className="mx-auto max-w-[1100px] px-6 pt-8 pb-16">
      <Cabecalho titulo="Editar caçamba" subtitulo="Atualize as informações" />
      <div className="rounded-[22px] bg-white p-8 shadow-cartao">
        {cacamba ? (
          <form className="grid gap-[18px]" onSubmit={salvar}>
            <div>
              <label className="mb-1.5 block text-[13px] font-semibold text-verde-escuro">
                Número de Série
              </label>
              <input
                className="w-full rounded-[14px] border border-[#e3e7e1] bg-[#f7f9f6] px-4 py-3.5 text-sm focus:border-verde-claro focus:outline-none focus:ring-2 focus:ring-[rgba(47,122,82,0.25)]"
                value={numeroSerie}
                onChange={(event) => setNumeroSerie(event.target.value)}
                required
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[13px] font-semibold text-verde-escuro">
                Cor
              </label>
              <input
                className="w-full rounded-[14px] border border-[#e3e7e1] bg-[#f7f9f6] px-4 py-3.5 text-sm focus:border-verde-claro focus:outline-none focus:ring-2 focus:ring-[rgba(47,122,82,0.25)]"
                value={cor}
                onChange={(event) => setCor(event.target.value)}
                required
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                className="inline-flex items-center justify-center gap-2 rounded-full bg-verde-primario px-6 py-3 font-semibold text-white shadow-botao transition-transform duration-200 hover:-translate-y-0.5"
                type="submit"
                disabled={salvando}
              >
                {salvando ? 'Salvando...' : 'Salvar alterações'}
              </button>
              <details className="relative" ref={acoesRef}>
                <summary className="inline-flex cursor-pointer list-none items-center justify-center gap-2 rounded-full bg-verde-primario px-6 py-3 font-semibold text-white shadow-botao transition-transform duration-200 hover:-translate-y-0.5">
                  Ações
                </summary>
                <div className="absolute right-0 top-[calc(100%+8px)] z-10 grid min-w-[180px] gap-2 rounded-[14px] border border-[#e7ece6] bg-white p-3 shadow-cartao">
                  {cacamba.status !== 'ALUGADA' ? (
                    <Link
                      href={`/cacambas/${id}/alugar`}
                      className="flex items-center justify-start gap-2 rounded-[12px] border border-[#e3e7e1] bg-[#f7f9f6] px-3 py-2.5 font-semibold text-verde-escuro hover:bg-[#eef3ef]"
                    >
                      Alugar
                    </Link>
                  ) : null}
                  <Link
                    href={`/cacambas/${id}/historico`}
                    className="flex items-center justify-start gap-2 rounded-[12px] border border-[#e3e7e1] bg-[#f7f9f6] px-3 py-2.5 font-semibold text-verde-escuro hover:bg-[#eef3ef]"
                  >
                    Histórico
                  </Link>
                  {cacamba.status === 'ALUGADA' && cacamba.ultimaLocacao?.dataFim == null ? (
                    <button
                      type="button"
                      className="flex items-center justify-start gap-2 rounded-[12px] border border-[#e3e7e1] bg-[#f7f9f6] px-3 py-2.5 font-semibold text-verde-escuro hover:bg-[#eef3ef]"
                      onClick={finalizarLocacao}
                      disabled={encerrando}
                    >
                      {encerrando ? 'Finalizando...' : 'Finalizar locação'}
                    </button>
                  ) : null}
                  <button
                    type="button"
                    className="flex items-center justify-start gap-2 rounded-[12px] border border-[rgba(195,58,58,0.3)] bg-[rgba(195,58,58,0.12)] px-3 py-2.5 font-semibold text-vermelho"
                    onClick={solicitarExclusao}
                    disabled={excluindo}
                  >
                    {excluindo ? 'Excluindo...' : 'Excluir caçamba'}
                  </button>
                </div>
              </details>
              <Link
                href="/cacambas"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[rgba(47,122,82,0.3)] px-[18px] py-[10px] font-semibold text-verde-primario"
              >
                Voltar
              </Link>
            </div>

            {confirmarExclusao ? (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(15,20,16,0.45)] p-6">
                <div className="w-[min(420px,92vw)] rounded-[18px] border border-[#e7ece6] bg-white p-6 shadow-cartao">
                  <h3 className="mb-2 text-verde-escuro">Confirmar exclusão</h3>
                  <p className="text-sm text-cinza-padrao">
                    Tem certeza que deseja excluir esta caçamba? Esta ação não pode ser desfeita.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button
                      type="button"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-vermelho px-6 py-3 font-semibold text-white shadow-botaoVermelho"
                      onClick={confirmarExclusaoAgora}
                      disabled={excluindo}
                    >
                      {excluindo ? 'Excluindo...' : 'Confirmar exclusão'}
                    </button>
                    <button
                      type="button"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[rgba(47,122,82,0.3)] px-[18px] py-[10px] font-semibold text-verde-primario"
                      onClick={() => setConfirmarExclusao(false)}
                      disabled={excluindo}
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              </div>
            ) : null}
          </form>
        ) : (
          <div className="rounded-[14px] bg-[rgba(47,122,82,0.12)] px-4 py-3 text-sm text-verde-primario">
            Carregando caçamba...
          </div>
        )}
      </div>
    </main>
  );
}

