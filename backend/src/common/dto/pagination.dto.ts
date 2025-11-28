import { IsNumber, IsOptional, IsString } from 'class-validator';
import { IsOrder } from '../decorators/order-validation.decorator';
import { TransformToIntBounds } from '../decorators/transform-to-int-bounds';

export class PaginationDto {
  @IsOptional()
  @IsNumber()
  @TransformToIntBounds(1, 50)
  page?: number;

  @IsOptional()
  @IsNumber()
  @TransformToIntBounds(1, 50)
  limit?: number;

  @IsOptional()
  @IsString()
  @IsOrder()
  order?: string;
}
