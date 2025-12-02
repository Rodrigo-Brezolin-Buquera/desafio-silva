import { ForbiddenException } from "@nestjs/common";

export type Biome = 
  | 'Amazônia'
  | 'Cerrado'
  | 'Mata Atlântica'
  | 'Caatinga'
  | 'Pampa'
  | 'Pantanal';

export const VALID_BIOMES: Biome[] = [
  'Amazônia',
  'Cerrado',
  'Mata Atlântica',
  'Caatinga',
  'Pampa',
  'Pantanal'
];

export class Catalog {
    constructor(
      public id: number,
      public commonName: string,
      public scientificName: string,
      public biomes: Biome[],
      public description: string
    ) {
      this.validateBiomes();

    }

    private validateBiomes(): void {
      for (const biome of this.biomes) {
        if (!VALID_BIOMES.includes(biome)) {
          throw new ForbiddenException(`Bioma inválido: ${biome}. Biomas válidos: ${VALID_BIOMES.join(', ')}`);
        }
      }
    }
  
    hasBiome(biome: Biome): boolean {
      return this.biomes.includes(biome);
    }
  
    addBiome(biome: Biome): void {
        if (!VALID_BIOMES.includes(biome)) {
          throw new Error(`Bioma inválido: ${biome}`);
        }
        
        if (!this.hasBiome(biome)) {
          this.biomes.push(biome);
        }
      }
  
    removeBiome(biome: Biome): void {
      const index = this.biomes.indexOf(biome);
      if (index > -1) {
        this.biomes.splice(index, 1);
      }
    }
  
    static fromJSON(json: any): Catalog {
      return new Catalog(
        json.id,
        json.commonName,
        json.scientificName,
        json.biomes,
        json.description
      );
    }
  
    toJSON(): any {
      return {
        id: this.id,
        commonName: this.commonName,
        scientificName: this.scientificName,
        biomes: this.biomes,
        description: this.description
      };
    }
  }