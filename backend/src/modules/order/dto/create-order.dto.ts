import { IsString, IsEnum, IsInt, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { OrderType } from '../../../entities/order.entity';

export class CreateOrderDto {
  @ApiProperty({ enum: OrderType, description: '订单类型' })
  @IsEnum(OrderType)
  type: OrderType;

  @ApiProperty({ description: '套餐ID' })
  @IsString()
  packageId: string;

  @ApiProperty({ description: '支付金额' })
  @IsInt()
  @Min(0)
  amount: number;
}