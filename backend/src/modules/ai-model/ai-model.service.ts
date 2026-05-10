import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AIModel, AiModelProvider } from '../../entities/ai-model.entity';
import { QueryModelsDto } from './dto/query-models.dto';

@Injectable()
export class AiModelService {
  constructor(
    @InjectRepository(AIModel)
    private aiModelRepository: Repository<AIModel>,
  ) {}

  async getModels(queryModelsDto: QueryModelsDto): Promise<AIModel[]> {
    const whereConditions: Partial<{
      provider: AiModelProvider;
      enabled: boolean;
    }> = {};

    if (queryModelsDto.provider !== undefined) {
      whereConditions.provider = queryModelsDto.provider;
    }

    if (queryModelsDto.enabled !== undefined) {
      whereConditions.enabled = queryModelsDto.enabled;
    }

    return this.aiModelRepository.find({
      where: whereConditions,
      order: { pointsCost: 'ASC' },
    });
  }

  async getModelByCode(code: string): Promise<AIModel> {
    const model = await this.aiModelRepository.findOne({ where: { code } });
    if (!model) {
      throw new NotFoundException('AI模型不存在');
    }
    return model;
  }

  async getEnabledModels(): Promise<AIModel[]> {
    return this.aiModelRepository.find({
      where: { enabled: true },
      order: { pointsCost: 'ASC' },
    });
  }
}