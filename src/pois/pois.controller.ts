import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PoisService } from './pois.service.js';
import { CreatePoisDto } from './dto/create-pois.dto.js';
import { UpdatePoisDto } from './dto/update-pois.dto.js';

@Controller('pois')
export class PoisController {
  constructor(private readonly poisService: PoisService) {}

  @Post()
  create(@Body() createPoisDto: CreatePoisDto) {
    return this.poisService.create(createPoisDto);
  }

  @Get()
  findAll() {
    return this.poisService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    try {
    return this.poisService.findOne(+id);
    }
    catch (error) {
      console.error('Error finding poi:', error);
      throw error;
    }
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePoisDto: UpdatePoisDto) {
    try {
    return this.poisService.update(+id, updatePoisDto);
    }
    catch (error) {
      console.error('Error updating poi:', error);
      throw error;
    }
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    try {
      return this.poisService.remove(+id);
    }
    catch (error) {
      console.error('Error deleting poi:', error);
      throw error;
    }
  }
}
