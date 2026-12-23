import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateStoreDto } from './dto/create-store.dto.js';
import { UpdateStoreDto } from './dto/update-store.dto.js';
import { StoresRepository } from './repositories/stores.repository.js';

// Service: regras de negócio.
@Injectable()
export class StoresService {
  constructor(private readonly repo: StoresRepository) {}

  async create(data: CreateStoreDto) {
    await this.ensureCnpjIsFree(data.cnpj);
    return await this.repo.create(data);
  }

  async find() {
    return await this.repo.find();
  }

  async findById(storeNo: number) {
    const store = await this.repo.findById(storeNo);
    if (!store) {
      throw new NotFoundException(`Loja ${storeNo} não encontrada`);
    }
    return store;
  }

  async update(storeNo: number, data: UpdateStoreDto) {
    const store = await this.findById(storeNo);

    if (data.cnpj && data.cnpj !== store.cnpj) {
      await this.ensureCnpjIsFree(data.cnpj);
    }
    return await this.repo.update(store, data);
  }

  async delete(storeNo: number) {
    await this.findById(storeNo);
    await this.repo.delete(storeNo);
  }

  private async ensureCnpjIsFree(cnpj: string) {
    if (await this.repo.findByCnpj(cnpj)) {
      throw new ConflictException(`Já existe uma loja com o CNPJ ${cnpj}`);
    }
  }
}
