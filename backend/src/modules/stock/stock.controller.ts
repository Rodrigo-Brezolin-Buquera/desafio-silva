import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Query,
  Put,
} from "@nestjs/common";
import { StockService } from "./stock.service";
import { CreateStockDto } from "./dto/create-stock.dto";
import { UpdateStockDto } from "./dto/update-stock.dto";
import { IsPublic } from "src/common/decorators/is-public.decorator";
import { GetStockDto } from "./dto/get-stock.dto";

@Controller("estoque")
export class StockController {
  constructor(private readonly stockService: StockService) {}

  @Post()
  @IsPublic()
  create(@Body() dto: CreateStockDto) {
    const result = this.stockService.create(dto);
    return {
      success: true,
      message: "Item criado com sucesso.",
      results: result,
    };
  }

  @Get()
  @IsPublic()
  findAll(@Query() dto: GetStockDto) {
    const results = this.stockService.findAll(dto);
    return {
      success: true,
      message: "Itens listados com sucesso.",
      results,
    };
  }

  @Get(":id")
  @IsPublic()
  findOne(@Param("id") id: string) {
    const result = this.stockService.findOne(+id);
    return {
      success: true,
      message: "Item encontrado.",
      results: result,
    };
  }

  @Put(":id")
  @IsPublic()
  update(@Param("id") id: string, @Body() dto: UpdateStockDto) {
    const result = this.stockService.update(+id, dto);
    return {
      success: true,
      message: "Item atualizado.",
      results: result,
    };
  }

  @Delete(":id")
  @IsPublic()
  remove(@Param("id") id: string) {
    const result = this.stockService.remove(+id);
    return {
      success: true,
      message: "Item removido.",
      results: result,
    };
  }
}
