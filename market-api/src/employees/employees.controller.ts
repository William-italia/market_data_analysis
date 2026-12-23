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
import { CreateEmployeeDto } from './dto/create-employee.dto.js';
import { UpdateEmployeeDto } from './dto/update-employee.dto.js';
import { EmployeesService } from './employees.service.js';

@Controller('employees')
export class EmployeesController {
  constructor(private readonly service: EmployeesService) {}

  @Post()
  create(@Body() body: CreateEmployeeDto) {
    return this.service.create(body);
  }

  @Get()
  find() {
    return this.service.find();
  }

  @Get(':id')
  findById(@Param('id', ParseIntPipe) empId: number) {
    return this.service.findById(empId);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) empId: number,
    @Body() body: UpdateEmployeeDto,
  ) {
    return this.service.update(empId, body);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param('id', ParseIntPipe) empId: number) {
    return this.service.delete(empId);
  }
}
