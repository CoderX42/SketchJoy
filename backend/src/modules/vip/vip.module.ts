import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VipController } from './vip.controller';
import { VipService } from './vip.service';
import { VipPackage } from '../../entities/vip-package.entity';
import { User } from '../../entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([VipPackage, User])],
  controllers: [VipController],
  providers: [VipService],
  exports: [VipService],
})
export class VipModule {}