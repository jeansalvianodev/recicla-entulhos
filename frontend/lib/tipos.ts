export type StatusCacamba = 'DISPONIVEL' | 'ALUGADA';

export type Locacao = {
  id: string;
  cacambaId?: string;
  cep: string;
  logradouro: string;
  bairro: string;
  cidade: string;
  diasLocacao?: number | null;
  dataPrevistaFim?: string | null;
  dataInicio: string;
  dataFim?: string | null;
};

export type Cacamba = {
  id: string;
  numeroSerie: string;
  cor: string;
  status: StatusCacamba;
  ultimaLocacao?: Locacao | null;
  criadoEm?: string;
  atualizadoEm?: string;
};
