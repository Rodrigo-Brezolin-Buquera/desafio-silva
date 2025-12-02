import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateCatalogDto } from "./dto/create-catalog.dto";
import { UpdateCatalogDto } from "./dto/update-catalog.dto";
import { CatalogRepository } from "./catalog.repository";
import { GetCatalogDto } from "./dto/get-catalog.dto";
import { Catalog } from "./entities/catalog.entity";

@Injectable()
export class CatalogService {
  constructor(private readonly repo: CatalogRepository) {}

  create(dto: CreateCatalogDto) {
    return this.repo.create(dto);
  }

  findAll(dto: GetCatalogDto) {
    const { id, commonName, scientificName, biome, page = 1 , limit= 20 } = dto;
    const hasFilters = id || commonName || scientificName || biome;
    
    const allData = hasFilters 
      ? this.repo.findWithFilters({ id, commonName, scientificName, biome })
      : this.repo.findAll();

    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedData = allData.slice(startIndex, endIndex); 

    return {
      data: paginatedData,
      totalItens: allData.length,
    }
  }
  
  findOne(id: number) {
    const exists = this.repo.findOne(id);

    if (!exists) {
      throw new NotFoundException("Item não encontrado no estoque");
    }

    return exists;
  }

  update(id: number, dto: UpdateCatalogDto) {
    const exists = this.findOne(id);
    const newCatalog = Catalog.fromJSON({
      id,
      commonName: dto.commonName ?? exists.commonName,
      scientificName: dto.scientificName ?? exists.scientificName,
      biomes: dto.biomes ?? exists.biomes,
      description: dto.description ?? exists.description,
    });

    return this.repo.update(id, newCatalog)
  }

  remove(id: number) {
    this.findOne(id);
    this.repo.remove(id);
  }
}
