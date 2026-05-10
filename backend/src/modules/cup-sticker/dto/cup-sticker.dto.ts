import { IsString, IsOptional, IsInt, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class GenerateCupStickerDto {
  @ApiProperty({ description: 'AI模型ID' })
  @IsString()
  modelId: string;

  @ApiProperty({ description: '模板ID' })
  @IsString()
  templateId: string;

  @ApiProperty({ description: '原始图片URL' })
  @IsString()
  originalImageUrl: string;
}

export class QueryTasksDto {
  @ApiPropertyOptional({ default: 1 })
  @IsInt()
  @IsOptional()
  page?: number = 1;

  @ApiPropertyOptional({ default: 20 })
  @IsInt()
  @IsOptional()
  pageSize?: number = 20;
}