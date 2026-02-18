'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Cabecalho } from '../../../../components/Cabecalho';
import { useToast } from '../../../../components/ToastProvider';
import { alugarCacamba, buscarCacamba } from '../../../../lib/api';
import { Cacamba } from '../../../../lib/tipos';
import { consultarCep } from '../../../../lib/viacep';

export default function PaginaAlugarCacamba() {
  const params = useParams();
  const id = params?.id as string;
  const router = useRouter();
  const [cacamba, setCacamba] = useState<Cacamba | null>(null);
  const [cep, setCep] = useState('');
  const [logradouro, setLogradouro] = useState('');
  const [bairro, setBairro] = useState('');
  const [cidade, setCidade] = useState('');
  const [diasLocacao, setDiasLocacao] = useState(1);
  const [cepConsultado, setCepConsultado] = useState('');
  const [carregandoCep, setCarregandoCep] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const { adicionarToast } = useToast();

  const carregar = async () => {
    try {
      const dados = await buscarCacamba(id);
      setCacamba(dados);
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

  const buscarCep = async (cepInformado?: string) => {
    const cepAlvo = (cepInformado ?? cep).replace(/\D/g, '');
    if (cepAlvo.length !== 8) {
      adicionarToast({ tipo: 'erro', mensagem: 'CEP inválido' });
      return;
    }

    try {
      setCarregandoCep(true);
      const dados = await consultarCep(cepAlvo);
      setCep(dados.cep);
      setLogradouro(dados.logradouro);
      setBairro(dados.bairro);
      setCidade(dados.cidade);
      setCepConsultado(cepAlvo);
    } catch (erroInterno) {
      adicionarToast({
        tipo: 'erro',
        mensagem: erroInterno instanceof Error ? erroInterno.message : 'Erro ao consultar CEP'
      });
    } finally {
      setCarregandoCep(false);
    }
  };

  useEffect(() => {
    const cepLimpo = cep.replace(/\D/g, '');
    if (cepLimpo.length !== 8 || cepLimpo === cepConsultado) {
      return;
    }

    const timeout = setTimeout(() => {
      if (!carregandoCep) {
        buscarCep(cepLimpo);
      }
    }, 500);

    return () => clearTimeout(timeout);
  }, [cep, cepConsultado, carregandoCep]);

  const salvar = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!cacamba) {
      return;
    }

    try {
      setSalvando(true);
      await alugarCacamba(cacamba.id, {
        cep: cep.trim(),
        logradouro: logradouro.trim(),
        bairro: bairro.trim(),
        cidade: cidade.trim(),
        diasLocacao
      });
      adicionarToast({ tipo: 'sucesso', mensagem: 'Locação realizada com sucesso.' });
      router.push(`/cacambas/${cacamba.id}/historico`);
    } catch (erroInterno) {
      adicionarToast({
        tipo: 'erro',
        mensagem: erroInterno instanceof Error ? erroInterno.message : 'Erro ao alugar'
      });
    } finally {
      setSalvando(false);
    }
  };

  return (
    <main className="mx-auto max-w-[1100px] px-6 pt-8 pb-16">
      <Cabecalho titulo="Alugar caçamba" subtitulo="Informe o endereço do cliente" />
      <div className="rounded-[22px] bg-white p-8 shadow-cartao">
        {cacamba ? (
          <>
            <div className="mb-4 rounded-[14px] bg-[rgba(47,122,82,0.12)] px-4 py-3 text-sm text-verde-primario">
              Caçamba selecionada: <strong>{cacamba.numeroSerie}</strong> ({cacamba.status})
            </div>
            {cacamba.status === 'ALUGADA' ? (
              <>
                <div className="rounded-[14px] bg-[rgba(195,58,58,0.12)] px-4 py-3 text-sm text-vermelho">
                  Esta caçamba já está alugada.
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link
                    href={`/cacambas/${cacamba.id}/editar`}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[rgba(47,122,82,0.3)] px-[18px] py-[10px] font-semibold text-verde-primario"
                  >
                    Voltar
                  </Link>
                </div>
              </>
            ) : (
              <form className="grid gap-[18px]" onSubmit={salvar}>
                <div className="grid items-end gap-4 sm:grid-cols-[minmax(0,1fr)_auto]">
                  <div>
                    <label className="mb-1.5 block text-[13px] font-semibold text-verde-escuro">
                      CEP
                    </label>
                    <input
                      className="w-full rounded-[14px] border border-[#e3e7e1] bg-[#f7f9f6] px-4 py-3.5 text-sm focus:border-verde-claro focus:outline-none focus:ring-2 focus:ring-[rgba(47,122,82,0.25)]"
                      value={cep}
                      onChange={(event) => setCep(event.target.value)}
                      placeholder="00000000"
                      required
                    />
                  </div>
                  <button
                    type="button"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[rgba(47,122,82,0.3)] px-[18px] py-[10px] font-semibold text-verde-primario"
                    onClick={() => buscarCep()}
                    disabled={carregandoCep}
                  >
                    {carregandoCep ? 'Buscando...' : 'Buscar CEP'}
                  </button>
                </div>

                <div>
                  <label className="mb-1.5 block text-[13px] font-semibold text-verde-escuro">
                    Logradouro
                  </label>
                  <input
                    className="w-full rounded-[14px] border border-[#e3e7e1] bg-[#f7f9f6] px-4 py-3.5 text-sm focus:border-verde-claro focus:outline-none focus:ring-2 focus:ring-[rgba(47,122,82,0.25)]"
                    value={logradouro}
                    onChange={(event) => setLogradouro(event.target.value)}
                    required
                  />
                </div>
                <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))]">
                  <div>
                    <label className="mb-1.5 block text-[13px] font-semibold text-verde-escuro">
                      Bairro
                    </label>
                    <input
                      className="w-full rounded-[14px] border border-[#e3e7e1] bg-[#f7f9f6] px-4 py-3.5 text-sm focus:border-verde-claro focus:outline-none focus:ring-2 focus:ring-[rgba(47,122,82,0.25)]"
                      value={bairro}
                      onChange={(event) => setBairro(event.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[13px] font-semibold text-verde-escuro">
                      Cidade
                    </label>
                    <input
                      className="w-full rounded-[14px] border border-[#e3e7e1] bg-[#f7f9f6] px-4 py-3.5 text-sm focus:border-verde-claro focus:outline-none focus:ring-2 focus:ring-[rgba(47,122,82,0.25)]"
                      value={cidade}
                      onChange={(event) => setCidade(event.target.value)}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-[13px] font-semibold text-verde-escuro">
                    Dias de locação
                  </label>
                  <input
                    className="w-full rounded-[14px] border border-[#e3e7e1] bg-[#f7f9f6] px-4 py-3.5 text-sm focus:border-verde-claro focus:outline-none focus:ring-2 focus:ring-[rgba(47,122,82,0.25)]"
                    type="number"
                    min={1}
                    max={365}
                    value={diasLocacao}
                    onChange={(event) => {
                      const valor = Number(event.target.value);
                      setDiasLocacao(Number.isNaN(valor) ? 1 : valor);
                    }}
                    placeholder="Ex.: 7"
                    required
                  />
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-verde-primario px-6 py-3 font-semibold text-white shadow-botao transition-transform duration-200 hover:-translate-y-0.5"
                    type="submit"
                    disabled={salvando}
                  >
                    {salvando ? 'Salvando...' : 'Confirmar aluguel'}
                  </button>
                  <Link
                    href={`/cacambas/${cacamba.id}/editar`}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[rgba(47,122,82,0.3)] px-[18px] py-[10px] font-semibold text-verde-primario"
                  >
                    Voltar
                  </Link>
                </div>
              </form>
            )}
          </>
        ) : (
          <div className="rounded-[14px] bg-[rgba(47,122,82,0.12)] px-4 py-3 text-sm text-verde-primario">
            Carregando caçamba...
          </div>
        )}
      </div>
    </main>
  );
}

