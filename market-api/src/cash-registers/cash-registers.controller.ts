import { Controller, Get } from '@nestjs/common';

@Controller('cash-registers')
export class CashRegistersController {
  @Get()
  findAll() {
    return [];
  }
}
