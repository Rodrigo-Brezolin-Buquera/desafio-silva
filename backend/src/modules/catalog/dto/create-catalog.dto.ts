import { 
    IsArray, 
    IsNotEmpty, 
    IsString, 
    ArrayNotEmpty,
    IsOptional, 
    MinLength,
    MaxLength,
    ArrayMinSize,
    ArrayMaxSize
  } from 'class-validator';
  import { Biome } from '../entities/catalog.entity';
  import { IsSafeString } from 'src/common/decorators/is-safe-string';
  
  export class CreateCatalogDto {
    @IsNotEmpty({ message: 'O nome comum é obrigatório' })
    @IsString({ message: 'O nome comum deve ser um texto' })
    @IsSafeString()
    @MinLength(3, { message: 'O nome comum deve ter no mínimo 3 caracteres' })
    @MaxLength(100, { message: 'O nome comum deve ter no máximo 100 caracteres' })
    commonName: string;
  
    @IsNotEmpty({ message: 'O nome científico é obrigatório' })
    @IsString({ message: 'O nome científico deve ser um texto' })
    @IsSafeString()
    @MinLength(3, { message: 'O nome científico deve ter no mínimo 3 caracteres' })
    @MaxLength(100, { message: 'O nome científico deve ter no máximo 100 caracteres' })
    scientificName: string;
  
    @IsArray({ message: 'Os biomas devem ser fornecidos como uma lista' })
    @ArrayNotEmpty({ message: 'É necessário informar pelo menos um bioma' })
    @ArrayMinSize(1, { message: 'É necessário informar pelo menos um bioma' })
    @ArrayMaxSize(6, { message: 'Não é possível informar mais de 6 biomas' })
    @IsString({ each: true, message: 'Cada bioma deve ser um texto válido' })
    biomes: Biome[];
  
    @IsOptional()
    @IsString({ message: 'A descrição deve ser um texto' })
    @IsSafeString()
    @MinLength(3, { message: 'A descrição deve ter no mínimo 3 caracteres' })
    @MaxLength(500, { message: 'A descrição deve ter no máximo 500 caracteres' })
    description?: string;
  }