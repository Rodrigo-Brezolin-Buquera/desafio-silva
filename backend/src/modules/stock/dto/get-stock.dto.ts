import {
  IsOptional,
  IsString,
  IsNotEmpty,
  IsIn,
} from "class-validator";
import { SearchType } from "../types";

export class GetStockDto {
  @IsOptional()
  @IsString({ message: "O termo de busca deve ser um texto" })
  @IsNotEmpty({ message: "O termo de busca não pode estar vazio" })
  field?: string;

  @IsOptional()
  @IsIn(["commonName", "scientificName", "biome"], {
    message: "Tipo de busca inválido. Use: commonName, scientificName ou biome",
  })
  searchBy?: SearchType;
}
