import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmployeesModule } from './employees/employees.module.js';
import { StoresModule } from './stores/stores.module.js';
import { StoreEntity } from './stores/entities/store.entity.js';
import { EmployeeEntity } from './employees/entities/employee.entity.js';
import { CashRegistersController } from './cash-registers/cash-registers.controller.js';
import { CashRegistersModule } from './cash-registers/cash-registers.module.js';
import { CashRegisterEntity } from './cash-registers/entities/cash-register.entity.js';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: 'market.db',
      // autoLoadEntities: true,
      entities: [StoreEntity, EmployeeEntity, CashRegisterEntity],
      synchronize: true,
    }),
    EmployeesModule,
    StoresModule,
    CashRegistersModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
