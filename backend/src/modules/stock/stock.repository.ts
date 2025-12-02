import { Injectable } from "@nestjs/common";
import { CreateStockDto } from "./dto/create-stock.dto";
import * as stocksData from "../../database/data/species.json";
import { FindFilters, StockData } from "./types";
import { Stock } from "./entities/stock.entity";

@Injectable()
export class StockRepository {
  private db: StockData[] = (stocksData as any).default || stocksData;

  create(dto: CreateStockDto): StockData {
    const newId = this.db.length > 0 ? this.db.length + 1 : 1;

    const newStock = Stock.fromJSON({
      id: newId,
      ...dto,
    });

    this.db.push(newStock);
    return newStock;
  }

  findAll():StockData[] {
    return this.db;
  }

  findOne(id: number): StockData | undefined {
    return this.db.find(item => item.id === id);
  }

  findWithFilters(filters: FindFilters): StockData[] {
  return this.db.filter(item => {
    if (filters.id !== undefined && item.id !== filters.id) {
      return false;
    }

    if (filters.commonName) {
      const searchTerm = filters.commonName.toLowerCase();
      if (!item.commonName.toLowerCase().includes(searchTerm)) {
        return false;
      }
    }
    if (filters.scientificName) {
      const searchTerm = filters.scientificName.toLowerCase();
      if (!item.scientificName.toLowerCase().includes(searchTerm)) {
        return false;
      }
    }
    if (filters.biome) {
      if (!Array.isArray(item.biomes)) {
        return false;
      }
      const searchTerm = filters.biome.toLowerCase();
      const hasBiome = item.biomes.some(b => 
        b.toLowerCase().includes(searchTerm)
      );
      if (!hasBiome) {
        return false;
      }
    }

    return true;
  });
}

  update(id: number, newStock: Stock): StockData | undefined {
    const index = this.db.findIndex(item => item.id === id);
    
    if (index === -1) {
      return undefined;
    }

    this.db[index] = {
      ...this.db[index],
      ...newStock
    };

    return this.db[index];
  }

  remove(id: number): boolean {
    const index = this.db.findIndex(item => item.id === id);
    
    if (index === -1) {
      return false;
    }

    this.db.splice(index, 1);
    return true;
  }
}
