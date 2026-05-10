import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as dashscope from '@dashscope/sdk';

export interface GenerationResult {
  imageUrl: string;
  taskId: string;
}

@Injectable()
export class WanxiangService {
  private readonly logger = new Logger(WanxiangService.name);
  private readonly apiKey: string;

  constructor(private configService: ConfigService) {
    this.apiKey = this.configService.get<string>('ai.dashscopeApiKey') || '';
  }

  async generateSketch(
    imageUrl: string,
    model: string = 'tongyi_sketch',
  ): Promise<GenerationResult> {
    if (!this.apiKey) {
      this.logger.warn('DASHSCOPE_API_KEY not configured, returning mock result');
      return this.generateMockResult();
    }

    try {
      const response = await dashscope.ImageGeneration.call(
        this.apiKey,
        {
          model: 'wanx-sketch-to-image',
          input: {
            image_url: imageUrl,
          },
          parameters: {
            size: '1024*1024',
          },
        },
      );

      if (response.statusCode === 200) {
        return {
          imageUrl: response.output.imageUrl,
          taskId: response.requestId,
        };
      }

      throw new Error(`API error: ${response.message}`);
    } catch (error) {
      this.logger.error(`Failed to generate sketch: ${error}`);
      throw error;
    }
  }

  private generateMockResult(): GenerationResult {
    return {
      imageUrl: 'https://picsum.photos/512/512',
      taskId: `mock_${Date.now()}`,
    };
  }
}