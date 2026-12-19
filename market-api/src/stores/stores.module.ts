import { Module } from '@nestjs/common';
import { StoresService } from './stores.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StoresController } from './stores.controller.js';
import { Store } from './entities/store.entity.js';

@Module({
  providers: [StoresService],
  controllers: [StoresController],
  imports: [
    TypeOrmModule.forFeature([
      Store
    ]),
  ]
})
export class StoresModule {}
