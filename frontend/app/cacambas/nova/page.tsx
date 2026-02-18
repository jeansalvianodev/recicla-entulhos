'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Link from 'next/link';
import { Cabecalho } from '../../../components/Cabecalho';
import { useToast } from '../../../components/ToastProvider';
import { criarCacamba } from '../../../lib/api';

export default function PaginaNovaCacamba() {
  const [numeroSerie, setNumeroSerie] = useState('');
  const [cor, setCor] = useState('');
  const [salvando, setSalvando] = useState(false);
  const { adicionarToast } = useToast();
  const router = useRouter();

  const salvar = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      setSalvando(true);
      await criarCacamba({
        numeroSerie: numeroSerie.trim(),
        cor: cor.trim()
      });
      adicionarToast({ tipo: 'sucesso', mensagem: 'Caçamba cadastrada com sucesso.' });
      router.push('/cacambas');
    } catch (erroInterno) {
      adicionarToast({
        tipo: 'erro',
        mensagem: erroInterno instanceof Error ? erroInterno.message : 'Erro ao salvar'
      });
    } finally {
      setSalvando(false);
    }
  };

  return (
    <main className="mx-auto max-w-[1100px] px-6 pt-8 pb-16">
      <Cabecalho titulo="Criar caçamba" subtitulo="Cadastre uma nova unidade" />
      <div className="rounded-[22px] bg-white p-8 shadow-cartao">
        <form className="grid gap-[18px]" onSubmit={salvar}>
          <div>
            <label className="mb-1.5 block text-[13px] font-semibold text-verde-escuro">
              Número de Série
            </label>
            <input
              className="w-full rounded-[14px] border border-[#e3e7e1] bg-[#f7f9f6] px-4 py-3.5 text-sm focus:border-verde-claro focus:outline-none focus:ring-2 focus:ring-[rgba(47,122,82,0.25)]"
              value={numeroSerie}
              onChange={(event) => setNumeroSerie(event.target.value)}
              placeholder="CAÇAMBA-01"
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
              placeholder="Amarela"
              required
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              className="inline-flex items-center justify-center gap-2 rounded-full bg-verde-primario px-6 py-3 font-semibold text-white shadow-botao transition-transform duration-200 hover:-translate-y-0.5"
              type="submit"
              disabled={salvando}
            >
              {salvando ? 'Salvando...' : 'Salvar caçamba'}
            </button>
            <Link
              href="/cacambas"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[rgba(47,122,82,0.3)] px-[18px] py-[10px] font-semibold text-verde-primario"
            >
              Voltar
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}

