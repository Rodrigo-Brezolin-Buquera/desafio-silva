import {
  IsOptional,
  IsString,
  IsNotEmpty,
  IsIn,
  MaxLength,
  IsPositive,
  Max,
} from "class-validator";
import { SearchType } from "../types";
import { PaginationDto } from "src/common/dto/pagination.dto";
import { IsSafeString } from "src/common/decorators/is-safe-string";
import { Biome } from "../entities/stock.entity";
import { Transform } from "class-transformer";

export class GetStockDto extends PaginationDto {
    @IsOptional()
    @Transform(({ value }) => (value !== undefined ? Number(value) : undefined))
    @IsPositive({message: 'o ID deve ser um número positivo'})
    @Max(999999999)
    id: number;

    @IsOptional()
    @IsSafeString()
    @MaxLength(100, { message: 'O nome comum deve ter no máximo 100 caracteres' })
    commonName: string;
  
    @IsOptional()
    @IsSafeString()
    @MaxLength(100, { message: 'O nome científico deve ter no máximo 100 caracteres' })
    scientificName: string;
  
    @IsOptional()
    @IsSafeString()
    @MaxLength(100, { message: 'O bioma deve ter no máximo 100 caracteres' })
    biome: Biome;
}
