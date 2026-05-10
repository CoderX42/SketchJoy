import {
  Controller,
  Get,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { AiModelService } from './ai-model.service';
import { QueryModelsDto } from './dto/query-models.dto';

@ApiTags('AI模型')
@Controller('ai-models')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class AiModelController {
  constructor(private readonly aiModelService: AiModelService) {}

  @Get()
  @ApiOperation({ summary: '获取AI模型列表' })
  @ApiQuery({ name: 'provider', required: false, enum: ['wanxiang', 'stable_diffusion', 'midjourney'] })
  @ApiQuery({ name: 'enabled', required: false, type: Boolean })
  async getModels(@Query() queryModelsDto: QueryModelsDto) {
    return this.aiModelService.getModels(queryModelsDto);
  }

  @Get('enabled')
  @ApiOperation({ summary: '获取已启用的AI模型列表' })
  async getEnabledModels() {
    return this.aiModelService.getEnabledModels();
  }

  @Get(':code')
  @ApiOperation({ summary: '获取模型详情' })
  async getModelByCode(@Param('code') code: string) {
    return this.aiModelService.getModelByCode(code);
  }
}