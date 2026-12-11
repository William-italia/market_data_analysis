import { Module } from '@nestjs/common';
import { EmployeesModule } from './employees/employees.module.js';
import { StoresModule } from './stores/stores.module.js';

@Module({
  imports: [EmployeesModule, StoresModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
