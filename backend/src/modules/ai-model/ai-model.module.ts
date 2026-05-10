import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AiModelController } from './ai-model.controller';
import { AiModelService } from './ai-model.service';
import { AIModel } from '../../entities/ai-model.entity';

@Module({
  imports: [TypeOrmModule.forFeature([AIModel])],
  controllers: [AiModelController],
  providers: [AiModelService],
  exports: [AiModelService],
})
export class AiModelModule {}