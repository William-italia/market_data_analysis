import { IsDateString, IsEnum, IsString, MaxLength } from 'class-validator';
import { Gender } from '../enums/gender.enum.js';

export class CreateEmployeeDto {
  @IsString()
  @MaxLength(14)
  firstName: string;

  @IsString()
  @MaxLength(16)
  lastName: string;

  @IsDateString()
  birthDate: string;

  @IsDateString()
  hireDate: string;

  @IsEnum(Gender)
  gender: Gender; // enum
}
