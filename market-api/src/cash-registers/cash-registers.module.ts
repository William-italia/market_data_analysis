import { Module } from '@nestjs/common';
import { CashRegistersService } from './cash-registers.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CashRegisterEntity } from './entities/cash-register.entity.js';
import { CashRegistersController } from './cash-registers.controller.js';
import { StoresService } from '../stores/stores.service.js';
import { CashRegistersRepository } from './repositories/cash-registers.repository.js';
import { TypeOrmCashRegistersRepository } from './repositories/typeorm-cash-registers.repository.js';
import { StoresModule } from '../stores/stores.module.js';

@Module({
  imports: [TypeOrmModule.forFeature([CashRegisterEntity]), StoresModule],
  providers: [
    CashRegistersService,
    {
      provide: CashRegistersRepository,
      useClass: TypeOrmCashRegistersRepository,
    },
  ],
  controllers: [CashRegistersController],
})
export class CashRegistersModule {}
