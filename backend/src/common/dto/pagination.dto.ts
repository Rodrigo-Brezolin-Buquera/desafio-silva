import { IsNumber, IsOptional, IsString } from 'class-validator';
import { IsOrder } from '../decorators/order-validation.decorator';
import { TransformToIntBounds } from '../decorators/transform-to-int-bounds';

export class PaginationDto {
  @IsOptional()
  @IsNumber()
  @TransformToIntBounds(1, 50)
  page? = 1;

  @IsOptional()
  @IsNumber()
  @TransformToIntBounds(1, 50)
  limit? = 20;
}
