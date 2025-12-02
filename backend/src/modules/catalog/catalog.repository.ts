import { Injectable } from "@nestjs/common";
import { CreateCatalogDto } from "./dto/create-catalog.dto";
import * as stocksData from "../../database/data/species.json";
import { FindFilters, CatalogData } from "./types";
import { Catalog } from "./entities/catalog.entity";

@Injectable()
export class CatalogRepository {
  private db: CatalogData[] = (stocksData as any).default || stocksData;

  create(dto: CreateCatalogDto): CatalogData {
    const newId = this.db.length > 0 ? this.db.length + 1 : 1;

    const newItem = Catalog.fromJSON({
      id: newId,
      ...dto,
    });

    this.db.push(newItem);
    return newItem;
  }

  findAll():CatalogData[] {
    return this.db;
  }

  findOne(id: number): CatalogData | undefined {
    return this.db.find(item => item.id === id);
  }

  findWithFilters(filters: FindFilters): CatalogData[] {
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

  update(id: number, newItem: Catalog): CatalogData | undefined {
    const index = this.db.findIndex(item => item.id === id);
    
    if (index === -1) {
      return undefined;
    }

    this.db[index] = {
      ...this.db[index],
      ...newItem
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
