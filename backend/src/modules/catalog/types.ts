import { Biome } from "./entities/catalog.entity";

export type CatalogData = {
  id: number;
  commonName: string;
  scientificName: string;
  biomes: Biome[];
  description: string;
};


export type FindFilters = {
  id?: number;
  commonName?: string;
  scientificName?: string;
  biome?: string;
}