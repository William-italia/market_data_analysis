import { CreateCashRegisterDto } from '../dto/create-cash-register.dto.js';
import { CashRegisterEntity } from '../entities/cash-register.entity.js';

export abstract class CashRegistersRepository {
  // abstract create(data: CreateCashRegisterDto): Promise<CashRegisterEntity>;
  //   abstract find(): Promise<CashRegisterEntity[]>;
  //   abstract findById(storeNo: number): Promise<CashRegisterEntity | null>;
  //   abstract findByCnpj(cnpj: string): Promise<CashRegisterEntity | null>;
  //   abstract update(
  //     store: CashRegisterEntity,
  //     data: any, // mudar aqui
  //   ): Promise<CashRegisterEntity>;
  //   abstract delete(storeNo: number): Promise<void>;
}
