import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CupStickerController } from './cup-sticker.controller';
import { CupStickerService } from './cup-sticker.service';
import { CupStickerRecord } from '../../entities/cup-sticker-record.entity';
import { User } from '../../entities/user.entity';
import { AIModel } from '../../entities/ai-model.entity';
import { WanxiangService } from '../../common/services/wanxiang.service';

@Module({
  imports: [TypeOrmModule.forFeature([CupStickerRecord, User, AIModel])],
  controllers: [CupStickerController],
  providers: [CupStickerService, WanxiangService],
  exports: [CupStickerService],
})
export class CupStickerModule {}