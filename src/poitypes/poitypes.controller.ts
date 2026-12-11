import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PoitypesService } from './poitypes.service.js';
import { CreatePoitypeDto } from './dto/create-poitype.dto.js';
import { UpdatePoitypeDto } from './dto/update-poitype.dto.js';

@Controller('poitypes')
export class PoitypesController {
  constructor(private readonly poitypesService: PoitypesService) {}

  @Post()
  create(@Body() createPoitypeDto: CreatePoitypeDto) {
    return this.poitypesService.create(createPoitypeDto);
  }

  @Get()
  findAll() {
    return this.poitypesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    try {
      return this.poitypesService.findOne(+id);
    }
    catch (error) {
      console.error('Error finding poitype:', error);
      throw error;
    }
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePoitypeDto: UpdatePoitypeDto) {
    try {
      return this.poitypesService.update(+id, updatePoitypeDto);
    }
    catch (error) {
      console.error('Error updating poitype:', error);
      throw error;
    }
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    try {
      return this.poitypesService.remove(+id);
    }
    catch (error) {
      console.error('Error removing poitype:', error);
      throw error;
    }
  }
}
