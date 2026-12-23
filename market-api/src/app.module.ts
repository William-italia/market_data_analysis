import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmployeesModule } from './employees/employees.module.js';
import { StoresModule } from './stores/stores.module.js';
import { StoreEntity } from './stores/entities/store.entity.js';
import { EmployeeEntity } from './employees/entities/employee.entity.js';

@Module({
  imports: [TypeOrmModule.forRoot({
    type: 'better-sqlite3',
    database: 'market.db',
    // autoLoadEntities: true,
    entities: [StoreEntity, EmployeeEntity],
    synchronize: true,
  }), 
  EmployeesModule, 
  StoresModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
