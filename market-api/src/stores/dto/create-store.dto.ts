import {
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  ValidateIf,
} from 'class-validator';

export class CreateStoreDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  storeName: string;

  // 14 caracteres sem pontuação. Aceita o CNPJ alfanumérico (2026):
  // 12 letras maiúsculas ou números + 2 dígitos. Não confere o dígito verificador.
  @Matches(/^[0-9A-Z]{12}\d{2}$/, {
    message: 'cnpj deve ter 14 caracteres, sem pontuação',
  })
  cnpj: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  city: string;

  @Matches(/^[A-Z]{2}$/, { message: 'state deve ser a UF, como SP' })
  state: string;

  // IsOptional: o campo pode não vir (ou vir null), pois a coluna aceita null.
  @IsOptional()
  @IsString()
  @MaxLength(200)
  address?: string | null;

  @IsOptional()
  @Matches(/^\d{8}$/, { message: 'zipCode deve ter 8 dígitos' })
  zipCode?: string | null;

  @IsDateString()
  openingDate: string;

  // ValidateIf em vez de IsOptional: pode não vir, mas null é recusado.
  @ValidateIf((_, value) => value !== undefined)
  @IsBoolean()
  isActive?: boolean;
}
