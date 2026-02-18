import { IsNotEmpty, IsString, Length } from 'class-validator';

export class CriarCacambaDto {
  @IsString({ message: 'Número de série deve ser um texto' })
  @IsNotEmpty({ message: 'Número de série é obrigatório' })
  @Length(3, 40, { message: 'Número de série deve ter entre 3 e 40 caracteres' })
  numeroSerie!: string;

  @IsString({ message: 'Cor deve ser um texto' })
  @IsNotEmpty({ message: 'Cor é obrigatória' })
  @Length(3, 30, { message: 'Cor deve ter entre 3 e 30 caracteres' })
  cor!: string;
}
