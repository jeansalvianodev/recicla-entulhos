import { Type } from 'class-transformer';
import { IsInt, IsNotEmpty, IsString, Length, Matches, Max, Min } from 'class-validator';

export class CriarLocacaoDto {
  @IsString({ message: 'CEP deve ser um texto' })
  @IsNotEmpty({ message: 'CEP é obrigatório' })
  @Matches(/^\d{5}-?\d{3}$/, { message: 'CEP deve conter 8 dígitos' })
  cep!: string;

  @IsString({ message: 'Logradouro deve ser um texto' })
  @IsNotEmpty({ message: 'Logradouro é obrigatório' })
  @Length(3, 120, { message: 'Logradouro deve ter entre 3 e 120 caracteres' })
  logradouro!: string;

  @IsString({ message: 'Bairro deve ser um texto' })
  @IsNotEmpty({ message: 'Bairro é obrigatório' })
  @Length(2, 80, { message: 'Bairro deve ter entre 2 e 80 caracteres' })
  bairro!: string;

  @IsString({ message: 'Cidade deve ser um texto' })
  @IsNotEmpty({ message: 'Cidade é obrigatória' })
  @Length(2, 80, { message: 'Cidade deve ter entre 2 e 80 caracteres' })
  cidade!: string;

  @Type(() => Number)
  @IsInt({ message: 'Dias de locação deve ser um número inteiro' })
  @Min(1, { message: 'Dias de locação deve ser no mínimo 1' })
  @Max(365, { message: 'Dias de locação deve ser no máximo 365' })
  diasLocacao!: number;
}
