import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ThrottlerModule } from '@nestjs/throttler';
import configuration from './config/configuration';

import { AuthModule } from './modules/auth/auth.module';
import { UserModule } from './modules/user/user.module';
import { PointsModule } from './modules/points/points.module';
import { VipModule } from './modules/vip/vip.module';
import { InviteModule } from './modules/invite/invite.module';
import { AiModelModule } from './modules/ai-model/ai-model.module';
import { StickerModule } from './modules/sticker/sticker.module';
import { TemplateModule } from './modules/template/template.module';
import { CupStickerModule } from './modules/cup-sticker/cup-sticker.module';
import { GalleryModule } from './modules/gallery/gallery.module';
import { OrderModule } from './modules/order/order.module';
import { OssModule } from './modules/oss/oss.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
    }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get<string>('database.host'),
        port: configService.get<number>('database.port'),
        username: configService.get<string>('database.username'),
        password: configService.get<string>('database.password'),
        database: configService.get<string>('database.database'),
        entities: [__dirname + '/entities/**/*.entity{.ts,.js}'],
        synchronize: configService.get<boolean>('database.synchronize'),
        logging: configService.get<boolean>('database.logging'),
      }),
    }),

    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 100,
      },
    ]),

    AuthModule,
    UserModule,
    PointsModule,
    VipModule,
    InviteModule,
    AiModelModule,
    StickerModule,
    TemplateModule,
    CupStickerModule,
    GalleryModule,
    OrderModule,
    OssModule,
  ],
})
export class AppModule {}