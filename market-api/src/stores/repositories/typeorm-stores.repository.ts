import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateStoreDto } from '../dto/create-store.dto.js';
import { UpdateStoreDto } from '../dto/update-store.dto.js';
import { StoreEntity } from '../entities/store.entity.js';
import { StoresRepository } from './stores.repository.js';

// Implementação com TypeORM: só aqui se fala com o banco.
@Injectable()
export class TypeOrmStoresRepository implements StoresRepository {
  constructor(
    @InjectRepository(StoreEntity)
    private readonly repository: Repository<StoreEntity>,
  ) {}

  async create(data: CreateStoreDto): Promise<StoreEntity> {
    return this.repository.save(this.repository.create(data));
  }

  async find(): Promise<StoreEntity[]> {
    return this.repository.find();
  }

  async findById(storeNo: number): Promise<StoreEntity | null> {
    return this.repository.findOneBy({ storeNo });
  }

  async findByCnpj(cnpj: string): Promise<StoreEntity | null> {
    return this.repository.findOneBy({ cnpj });
  }

  async update(store: StoreEntity, data: UpdateStoreDto): Promise<StoreEntity> {
    const updated = this.repository.merge(store, data, {
      updatedAt: new Date().toISOString().slice(0, 10),
    });
    return this.repository.save(updated);
  }

  async delete(storeNo: number): Promise<void> {
    await this.repository.delete({ storeNo });
  }
}
