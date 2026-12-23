import { CreateEmployeeDto } from '../dto/create-employee.dto.js';
import { UpdateEmployeeDto } from '../dto/update-employee.dto.js';
import { EmployeeEntity } from '../entities/employee.entity.js';

// Contrato: diz O QUE o repositório faz, sem dizer COMO.
export abstract class EmployeesRepository {
  abstract create(data: CreateEmployeeDto): Promise<EmployeeEntity>;
  abstract find(): Promise<EmployeeEntity[]>;
  abstract findById(empId: number): Promise<EmployeeEntity | null>;
  // NOVOS
  abstract update(
    employee: EmployeeEntity,
    data: UpdateEmployeeDto,
  ): Promise<EmployeeEntity>;
  abstract delete(empId: number): Promise<void>;
}
