import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GalleryController } from './gallery.controller';
import { GalleryService } from './gallery.service';
import { GalleryPost } from '../../entities/gallery-post.entity';
import { GalleryLike } from '../../entities/gallery-like.entity';
import { GalleryFavorite } from '../../entities/gallery-favorite.entity';
import { GalleryComment } from '../../entities/gallery-comment.entity';
import { User } from '../../entities/user.entity';
import { PointRecord } from '../../entities/point-record.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      GalleryPost,
      GalleryLike,
      GalleryFavorite,
      GalleryComment,
      User,
      PointRecord,
    ]),
  ],
  controllers: [GalleryController],
  providers: [GalleryService],
  exports: [GalleryService],
})
export class GalleryModule {}