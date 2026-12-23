import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateStoreDto } from './dto/create-store.dto.js';
import { UpdateStoreDto } from './dto/update-store.dto.js';
import { StoresService } from './stores.service.js';

// Controller: recebe a requisição HTTP e repassa para o service.
@Controller('stores')
export class StoresController {
  constructor(private readonly service: StoresService) {}

  @Post()
  create(@Body() body: CreateStoreDto) {
    return this.service.create(body);
  }

  @Get()
  find() {
    return this.service.find();
  }

  @Get(':id')
  findById(@Param('id', ParseIntPipe) storeNo: number) {
    return this.service.findById(storeNo);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) storeNo: number,
    @Body() body: UpdateStoreDto,
  ) {
    return this.service.update(storeNo, body);
  }

  // Responde 204: deu certo, sem conteúdo.
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param('id', ParseIntPipe) storeNo: number) {
    return this.service.delete(storeNo);
  }
}
