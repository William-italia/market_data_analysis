import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { CashRegisterEntity } from '../../cash-registers/entities/cash-register.entity.js';

@Entity('stores')
export class StoreEntity {
  @PrimaryGeneratedColumn('increment', { name: 'store_no' })
  storeNo: number;

  @Column({ name: 'store_name', type: 'varchar', length: 100 })
  storeName: string;

  @Column({ type: 'varchar', length: 14, unique: true })
  cnpj: string;

  @Column({ type: 'varchar', length: 100 })
  city: string;

  @Column({ type: 'varchar', length: 2 })
  state: string;

  @Column({ type: 'varchar', length: 200, nullable: true })
  address: string | null;

  @Column({ name: 'zip_code', type: 'varchar', length: 8, nullable: true })
  zipCode: string | null;

  // Colunas "date" são lidas como string no formato YYYY-MM-DD
  @Column({ name: 'opening_date', type: 'date' })
  openingDate: string;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive: boolean;

  @Column({ name: 'updated_at', type: 'date', nullable: true })
  updatedAt: string | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @OneToMany(() => CashRegisterEntity, (cashRegister) => cashRegister.store)
  cashRegisters: CashRegisterEntity[];
}
