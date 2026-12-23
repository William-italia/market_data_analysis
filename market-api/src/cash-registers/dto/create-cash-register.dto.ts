import {
  IsBoolean,
  IsInt,
  IsOptional,
  IsPositive,
  ValidateIf,
} from 'class-validator';

export class CreateCashRegisterDto {
  @IsInt()
  @IsPositive()
  storeNo: number;

  @ValidateIf((_, value) => value !== undefined)
  @IsBoolean()
  isActive?: boolean;
}
