import { IsInt, IsOptional, IsEnum, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { OrderStatus } from '../../../entities/order.entity';

export class QueryOrdersDto {
  @ApiPropertyOptional({ default: 1, description: '页码' })
  @IsInt()
  @IsOptional()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({ default: 20, description: '每页数量' })
  @IsInt()
  @IsOptional()
  @Min(1)
  pageSize?: number = 20;

  @ApiPropertyOptional({ enum: OrderStatus, description: '订单状态' })
  @IsEnum(OrderStatus)
  @IsOptional()
  status?: OrderStatus;
}