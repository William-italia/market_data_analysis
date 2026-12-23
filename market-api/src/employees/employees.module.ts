import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmployeesService } from './employees.service.js';
import { EmployeesController } from './employees.controller.js';
import { EmployeeEntity } from './entities/employee.entity.js';
import { EmployeesRepository } from './repositories/employees.repository.js';
import { TypeOrmEmployeesRepository } from './repositories/typeorm-employees.repository.js';

@Module({
  controllers: [EmployeesController],
  imports: [TypeOrmModule.forFeature([EmployeeEntity])],
  providers: [
    EmployeesService,
    {
      provide: EmployeesRepository,
      useClass: TypeOrmEmployeesRepository,
    },
  ],
})
export class EmployeesModule {}
