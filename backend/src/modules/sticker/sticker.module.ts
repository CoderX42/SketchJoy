import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StickerController } from './sticker.controller';
import { StickerService } from './sticker.service';
import { Sticker } from '../../entities/sticker.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Sticker])],
  controllers: [StickerController],
  providers: [StickerService],
  exports: [StickerService],
})
export class StickerModule {}