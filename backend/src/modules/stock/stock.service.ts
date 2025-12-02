import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateStockDto } from "./dto/create-stock.dto";
import { UpdateStockDto } from "./dto/update-stock.dto";
import { StockRepository } from "./stock.repository";
import { GetStockDto } from "./dto/get-stock.dto";
import { Stock } from "./entities/stock.entity";

@Injectable()
export class StockService {
  constructor(private readonly repo: StockRepository) {}

  create(dto: CreateStockDto) {
    return this.repo.create(dto);
  }

  findAll(dto: GetStockDto) {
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

  update(id: number, dto: UpdateStockDto) {
    const exists = this.findOne(id);
    const newStock = Stock.fromJSON({
      id,
      commonName: dto.commonName ?? exists.commonName,
      scientificName: dto.scientificName ?? exists.scientificName,
      biomes: dto.biomes ?? exists.biomes,
      description: dto.description ?? exists.description,
    });

    return this.repo.update(id, newStock)
  }

  remove(id: number) {
    this.findOne(id);
    this.repo.remove(id);
  }
}
