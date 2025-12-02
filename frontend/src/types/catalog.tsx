export type CatalogItem = {
    id: number;
    commonName: string;
    scientificName: string;
    biomes: Biome[];
    description: string;
  };

  export type Biome = 
  | 'Amazônia'
  | 'Cerrado'
  | 'Mata Atlântica'
  | 'Caatinga'
  | 'Pampa'
  | 'Pantanal';

export const BIOMES: Biome[] = [
    'Amazônia',
    'Cerrado',
    'Mata Atlântica',
    'Caatinga',
    'Pampa',
    'Pantanal',
  ];