import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Gender } from '../enums/gender.enum.js';

@Entity('employees')
export class EmployeeEntity {
  @PrimaryGeneratedColumn('increment', { name: 'emp_id' })
  empId: number;

  @Column({ name: 'birth_date', type: 'date' })
  birthDate: string;

  @Column({ name: 'first_name', type: 'varchar', length: 14 })
  firstName: string;

  @Column({ name: 'last_name', type: 'varchar', length: 16 })
  lastName: string;

  @Column({ type: 'varchar', length: 1 })
  gender: Gender;

  @Column({ name: 'hire_date', type: 'date' })
  hireDate: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'updated_at', type: 'date', nullable: true })
  updatedAt: string | null;
}
