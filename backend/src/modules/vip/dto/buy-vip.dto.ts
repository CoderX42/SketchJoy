import { IsEnum, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { VipPackageType } from '../../../entities/vip-package.entity';

export class BuyVipDto {
  @ApiProperty({ enum: VipPackageType, description: 'VIP套餐类型' })
  @IsEnum(VipPackageType)
  @IsNotEmpty()
  type: VipPackageType;
}