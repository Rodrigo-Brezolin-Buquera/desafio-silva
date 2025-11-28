import { Biome } from "./entities/stock.entity";

export interface StockData {
    id: number;
    commonName: string;
    scientificName: string;
    biomes: Biome[];
    description: string;
  }