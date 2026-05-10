import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsEnum, IsBoolean } from 'class-validator';
import { AiModelProvider } from '../../../entities/ai-model.entity';

export class QueryModelsDto {
  @ApiPropertyOptional({ enum: AiModelProvider, description: 'AI模型提供商' })
  @IsEnum(AiModelProvider)
  @IsOptional()
  provider?: AiModelProvider;

  @ApiPropertyOptional({ description: '是否只返回启用的模型' })
  @IsBoolean()
  @IsOptional()
  enabled?: boolean;
}