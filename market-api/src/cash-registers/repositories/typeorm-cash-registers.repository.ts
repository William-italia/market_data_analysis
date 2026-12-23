import { Injectable } from '@nestjs/common';
import { CashRegistersRepository } from './cash-registers.repository.js';
import { CreateCashRegisterDto } from '../dto/create-cash-register.dto.js';
import { CashRegisterEntity } from '../entities/cash-register.entity.js';

@Injectable()
export class TypeOrmCashRegistersRepository implements CashRegistersRepository {}
