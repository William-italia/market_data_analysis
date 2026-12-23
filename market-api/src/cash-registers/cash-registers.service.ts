import { Injectable } from '@nestjs/common';
import { StoresService } from '../stores/stores.service.js';
import { CashRegistersRepository } from './repositories/cash-registers.repository.js';

@Injectable()
export class CashRegistersService {
  constructor(
    private readonly repo: CashRegistersRepository,
    private readonly storesService: StoresService,
  ) {}
}
