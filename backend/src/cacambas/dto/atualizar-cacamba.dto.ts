import { IsOptional, IsString, Length } from 'class-validator';

export class AtualizarCacambaDto {
  @IsOptional()
  @IsString({ message: 'Número de série deve ser um texto' })
  @Length(3, 40, { message: 'Número de série deve ter entre 3 e 40 caracteres' })
  numeroSerie?: string;

  @IsOptional()
  @IsString({ message: 'Cor deve ser um texto' })
  @Length(3, 30, { message: 'Cor deve ter entre 3 e 30 caracteres' })
  cor?: string;
}
