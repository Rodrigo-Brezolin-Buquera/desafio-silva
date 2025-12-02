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
import { CatalogService } from "./catalog.service";
import { CreateCatalogDto } from "./dto/create-catalog.dto";
import { UpdateCatalogDto } from "./dto/update-catalog.dto";
import { IsPublic } from "src/common/decorators/is-public.decorator";
import { GetCatalogDto } from "./dto/get-catalog.dto";

@Controller("catalog")
export class CatalogController {
  constructor(private readonly service: CatalogService) {}

  @Post()
  @IsPublic()
  create(@Body() dto: CreateCatalogDto) {
    const result = this.service.create(dto);
    return {
      success: true,
      message: "Item criado com sucesso.",
      results: result,
    };
  }

  @Get()
  @IsPublic()
  findAll(@Query() dto: GetCatalogDto) {
    const results = this.service.findAll(dto);
    return {
      success: true,
      message: "Itens listados com sucesso.",
      results,
    };
  }

  @Get(":id")
  @IsPublic()
  findOne(@Param("id") id: string) {
    const result = this.service.findOne(+id);
    return {
      success: true,
      message: "Item encontrado.",
      results: result,
    };
  }

  @Put(":id")
  @IsPublic()
  update(@Param("id") id: string, @Body() dto: UpdateCatalogDto) {
    const result = this.service.update(+id, dto);
    return {
      success: true,
      message: "Item atualizado.",
      results: result,
    };
  }

  @Delete(":id")
  @IsPublic()
  remove(@Param("id") id: string) {
    const result = this.service.remove(+id);
    return {
      success: true,
      message: "Item removido.",
      results: result,
    };
  }
}
