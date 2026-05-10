import { IsInt, Min, IsString, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class DeductPointsDto {
  @ApiProperty({ description: '扣减积分数量' })
  @IsInt()
  @Min(0)
  amount: number;

  @ApiProperty({ description: 'AI模型ID' })
  @IsString()
  modelId: string;

  @ApiPropertyOptional({ description: '描述' })
  @IsString()
  @IsOptional()
  description?: string;
}

export class RechargePointsDto {
  @ApiProperty({ description: '充值积分数量' })
  @IsInt()
  @Min(1)
  amount: number;

  @ApiPropertyOptional({ description: '订单ID' })
  @IsString()
  @IsOptional()
  orderId?: string;
}

export class QueryDto {
  @ApiPropertyOptional({ default: 1 })
  @IsInt()
  @IsOptional()
  page?: number = 1;

  @ApiPropertyOptional({ default: 20 })
  @IsInt()
  @IsOptional()
  pageSize?: number = 20;
}