import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { StockService } from './stock.service';
import { CreateStockDto } from './dto/create-stock.dto';
import { UpdateStockDto } from './dto/update-stock.dto';
import { IsPublic } from 'src/common/decorators/is-public.decorator';

@Controller('estoque')
export class StockController {
  constructor(private readonly stockService: StockService) {}

  @Post()
  @IsPublic()
  create(@Body() createStockDto: CreateStockDto) {
    return this.stockService.create(createStockDto);
  }

  @Get()
  @IsPublic()
  findAll() {
    return this.stockService.findAll();
  }

  @Get(':id')
  @IsPublic()
  findOne(@Param('id') id: string) {
    return this.stockService.findOne(+id);
  }

  @Patch(':id')
  @IsPublic()
  update(@Param('id') id: string, @Body() updateStockDto: UpdateStockDto) {
    return this.stockService.update(+id, updateStockDto);
  }

  @Delete(':id')
  @IsPublic()
  remove(@Param('id') id: string) {
    return this.stockService.remove(+id);
  }
}
