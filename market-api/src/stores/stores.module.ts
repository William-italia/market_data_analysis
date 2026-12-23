import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StoreEntity } from './entities/store.entity.js';
import { StoresRepository } from './repositories/stores.repository.js';
import { TypeOrmStoresRepository } from './repositories/typeorm-stores.repository.js';
import { StoresController } from './stores.controller.js';
import { StoresService } from './stores.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([StoreEntity])],
  controllers: [StoresController],
  providers: [
    StoresService,
    // Quando alguém pedir StoresRepository, o Nest entrega a versão TypeORM.
    { provide: StoresRepository, useClass: TypeOrmStoresRepository },
  ],
  exports: [StoresService],
})
export class StoresModule {}
