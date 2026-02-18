export async function consultarCep(cep: string): Promise<{
  cep: string;
  logradouro: string;
  bairro: string;
  cidade: string;
}> {
  const cepLimpo = cep.replace(/\D/g, '');
  if (cepLimpo.length !== 8) {
    throw new Error('CEP inválido');
  }

  const resposta = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
  if (!resposta.ok) {
    throw new Error('Falha ao consultar o CEP');
  }

  const dados = (await resposta.json()) as {
    cep?: string;
    logradouro?: string;
    bairro?: string;
    localidade?: string;
    erro?: boolean;
  };

  if (dados.erro) {
    throw new Error('CEP não encontrado');
  }

  return {
    cep: (dados.cep ?? cepLimpo).replace(/\D/g, ''),
    logradouro: dados.logradouro ?? '',
    bairro: dados.bairro ?? '',
    cidade: dados.localidade ?? ''
  };
}
