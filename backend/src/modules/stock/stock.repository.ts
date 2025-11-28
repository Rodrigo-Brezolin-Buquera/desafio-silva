import { Injectable } from "@nestjs/common";
import { CreateStockDto } from "./dto/create-stock.dto";
import * as stocksData from "../../database/data/species.json";
import { StockData } from "./types";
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

  findByBiome(biome: string): StockData[] {
    const term = biome.toLowerCase();
    return this.db.filter(item => { 
      if (!Array.isArray(item.biomes)) {
        return false;
      }

      return item.biomes.some(b => b.toLowerCase().includes(term)
      );
    });
  }

  findByCommonName(name: string): StockData[] {
    return this.db.filter(item =>
      item.commonName.toLowerCase().includes(name.toLowerCase())
    );
  }

  findByScientificName(name: string): StockData[] {
    return this.db.filter(item =>
      item.scientificName.toLowerCase().includes(name.toLowerCase())
    );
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
