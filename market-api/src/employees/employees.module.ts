import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmployeesService } from './employees.service.js';
import { EmployeesController } from './employees.controller.js';
import { Employee } from './entities/employee.entity.js';

@Module({
  providers: [EmployeesService],
  controllers: [EmployeesController],
  imports: [
    TypeOrmModule.forFeature([
      Employee
    ])
  ]
})
export class EmployeesModule {}
