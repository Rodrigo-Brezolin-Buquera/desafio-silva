import { Biome } from "./entities/stock.entity";

export type StockData = {
  id: number;
  commonName: string;
  scientificName: string;
  biomes: Biome[];
  description: string;
};

export type SearchType = "commonName" | "scientificName" | "biome";


export type FindFilters = {
  id?: number;
  commonName?: string;
  scientificName?: string;
  biome?: string;
}