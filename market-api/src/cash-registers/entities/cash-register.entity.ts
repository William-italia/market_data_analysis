import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { StoreEntity } from '../../stores/entities/store.entity.js';

@Entity('cash_registers')
export class CashRegisterEntity {
  @PrimaryGeneratedColumn('increment', { name: 'register_no' })
  registerNo: number;

  @Column({ name: 'store_no', type: 'int' })
  storeNo: number;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive: boolean;

  @ManyToOne(() => StoreEntity, (store) => store.cashRegisters, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'store_no' })
  store: Relation<StoreEntity>;
}
