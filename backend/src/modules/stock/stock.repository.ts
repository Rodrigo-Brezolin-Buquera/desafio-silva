import { Injectable } from '@nestjs/common';
import { CreateStockDto } from './dto/create-stock.dto';
import { UpdateStockDto } from './dto/update-stock.dto';

import * as stocksData from '../../database/data/species.json';
import { StockData } from './types';


@Injectable()
export class StockRepository {

    private db: StockData[] = (stocksData as any).default || stocksData;

  create() {
    return 'This action adds a new stock';
  }

  findAll() {
    return this.db
  }

  findOne(id: number) {
    return `This action returns a #${id} stock`;
  }

  update(id: number, updateStockDto: UpdateStockDto) {
    return `This action updates a #${id} stock`;
  }

  remove(id: number) {
    return `This action removes a #${id} stock`;
  }
}
