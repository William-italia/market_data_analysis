import { CreateStoreDto } from '../dto/create-store.dto.js';
import { UpdateStoreDto } from '../dto/update-store.dto.js';
import { StoreEntity } from '../entities/store.entity.js';

// Contrato: diz O QUE o repositório faz, sem dizer COMO.
export abstract class StoresRepository {
  abstract create(data: CreateStoreDto): Promise<StoreEntity>;
  abstract find(): Promise<StoreEntity[]>;
  abstract findById(storeNo: number): Promise<StoreEntity | null>;
  abstract findByCnpj(cnpj: string): Promise<StoreEntity | null>;
  abstract update(
    store: StoreEntity,
    data: UpdateStoreDto,
  ): Promise<StoreEntity>;
  abstract delete(storeNo: number): Promise<void>;
}
