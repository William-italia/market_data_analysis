import { Injectable, NotFoundException } from '@nestjs/common';
import { EmployeesRepository } from './repositories/employees.repository.js';
import { CreateEmployeeDto } from './dto/create-employee.dto.js';
import { UpdateEmployeeDto } from './dto/update-employee.dto.js';

@Injectable()
export class EmployeesService {
  constructor(private readonly repo: EmployeesRepository) {}

  async create(data: CreateEmployeeDto) {
    return await this.repo.create(data);
  }

  async find() {
    return await this.repo.find();
  }

  async findById(empId: number) {
    const employee = await this.repo.findById(empId);
    if (!employee) {
      throw new NotFoundException(`Funcionário ${empId} não encontrado`);
    }
    return employee;
  }

  async update(empId: number, data: UpdateEmployeeDto) {
    const employee = await this.findById(empId);
    return await this.repo.update(employee, data);
  }

  async delete(empId: number) {
    await this.findById(empId);
    await this.repo.delete(empId);
  }
}
