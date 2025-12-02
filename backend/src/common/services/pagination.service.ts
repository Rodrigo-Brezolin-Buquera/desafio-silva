import { Injectable } from '@nestjs/common';
import { PaginationDto } from '../dto/pagination.dto';

export type PaginationParams = {
  take: number;
  skip: number;
};

@Injectable()
export class PaginationService {
  getPagination(data: PaginationDto): PaginationParams {
    const page = data.page || 1;
    const limit = data.limit || 20;
    
    return {
      take: limit,
      skip: (page - 1) * limit,
    };
  }
}
