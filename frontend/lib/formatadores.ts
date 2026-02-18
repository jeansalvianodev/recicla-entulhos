import { Locacao } from './tipos';

export function formatarData(dataIso?: string | null): string {
  if (!dataIso) {
    return '-';
  }
  return new Date(dataIso).toLocaleDateString('pt-BR');
}

export function formatarEndereco(locacao?: Locacao | null): string {
  if (!locacao) {
    return 'Sem locação registrada';
  }
  return `${locacao.logradouro}, ${locacao.bairro} - ${locacao.cidade}`;
}
