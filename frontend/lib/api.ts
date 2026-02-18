import { Cacamba, Locacao, StatusCacamba } from './tipos';

const URL_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

type OpcoesRequisicao = RequestInit & { dados?: unknown };

async function requisicaoApi<T>(caminho: string, opcoes: OpcoesRequisicao = {}): Promise<T> {
  const { dados, headers, ...resto } = opcoes;
  const resposta = await fetch(`${URL_BASE}${caminho}`, {
    ...resto,
    headers: {
      'Content-Type': 'application/json',
      ...(headers ?? {})
    },
    body: dados ? JSON.stringify(dados) : undefined
  });

  if (!resposta.ok) {
    const mensagem = await extrairMensagemErro(resposta);
    throw new Error(mensagem);
  }

  return (await resposta.json()) as T;
}

async function extrairMensagemErro(resposta: Response): Promise<string> {
  const tipoConteudo = resposta.headers.get('content-type') ?? '';

  if (tipoConteudo.includes('application/json')) {
    try {
      const dados = (await resposta.json()) as {
        message?: string | string[];
        error?: string;
      };

      if (Array.isArray(dados.message)) {
        return dados.message.join('\n');
      }
      if (typeof dados.message === 'string' && dados.message.trim()) {
        return dados.message;
      }
      if (typeof dados.error === 'string' && dados.error.trim()) {
        return dados.error;
      }
    } catch {
      // fallback abaixo
    }
  }

  const texto = await resposta.text();
  return texto || 'Erro ao comunicar com a API';
}

export async function listarCacambas(filtros: {
  numeroSerie?: string;
  status?: StatusCacamba | 'ENCERRADO' | 'VENCIDO';
}): Promise<Cacamba[]> {
  const parametros = new URLSearchParams();
  if (filtros.numeroSerie) {
    parametros.append('numeroSerie', filtros.numeroSerie);
  }
  if (filtros.status) {
    parametros.append('status', filtros.status);
  }

  const sufixo = parametros.toString() ? `?${parametros.toString()}` : '';
  return requisicaoApi<Cacamba[]>(`/cacambas${sufixo}`);
}

export async function buscarCacamba(id: string): Promise<Cacamba> {
  return requisicaoApi<Cacamba>(`/cacambas/${id}`);
}

export async function criarCacamba(dados: {
  numeroSerie: string;
  cor: string;
}): Promise<Cacamba> {
  return requisicaoApi<Cacamba>('/cacambas', {
    method: 'POST',
    dados
  });
}

export async function atualizarCacamba(
  id: string,
  dados: { numeroSerie?: string; cor?: string }
): Promise<Cacamba> {
  return requisicaoApi<Cacamba>(`/cacambas/${id}`, {
    method: 'PUT',
    dados
  });
}

export async function excluirCacamba(id: string): Promise<Cacamba> {
  return requisicaoApi<Cacamba>(`/cacambas/${id}`, {
    method: 'DELETE'
  });
}

export async function alugarCacamba(
  id: string,
  dados: {
    cep: string;
    logradouro: string;
    bairro: string;
    cidade: string;
    diasLocacao: number;
  }
): Promise<Locacao> {
  return requisicaoApi<Locacao>(`/cacambas/${id}/locacoes`, {
    method: 'POST',
    dados
  });
}

export async function listarHistoricoCacamba(id: string): Promise<Locacao[]> {
  return requisicaoApi<Locacao[]>(`/cacambas/${id}/locacoes`);
}

export async function encerrarLocacao(locacaoId: string): Promise<Locacao> {
  return requisicaoApi<Locacao>(`/cacambas/locacoes/${locacaoId}/encerrar`, {
    method: 'PATCH'
  });
}
