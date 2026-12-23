import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Injectable } from '@nestjs/common';
import { EmployeeEntity } from '../entities/employee.entity.js';
import { EmployeesRepository } from './employees.repository.js';
import { CreateEmployeeDto } from '../dto/create-employee.dto.js';
import { UpdateEmployeeDto } from '../dto/update-employee.dto.js';

// Implementação do contrato usando TypeORM: só aqui se fala com o banco.
@Injectable()
export class TypeOrmEmployeesRepository implements EmployeesRepository {
  constructor(
    @InjectRepository(EmployeeEntity)
    private readonly repository: Repository<EmployeeEntity>,
  ) {}

  async create(data: CreateEmployeeDto): Promise<EmployeeEntity> {
    return this.repository.save(this.repository.create(data));
  }

  async find(): Promise<EmployeeEntity[]> {
    return this.repository.find();
  }

  async findById(empId: number): Promise<EmployeeEntity | null> {
    return this.repository.findOneBy({ empId });
  }

  async update(
    employee: EmployeeEntity,
    data: UpdateEmployeeDto,
  ): Promise<EmployeeEntity> {
    const updated = this.repository.merge(employee, data, {
      updatedAt: new Date().toISOString().slice(0, 10),
    });

    return this.repository.save(updated);
  }

  // NOVO: apaga a linha do banco de vez.
  async delete(empId: number): Promise<void> {
    await this.repository.delete({ empId });
  }
}
