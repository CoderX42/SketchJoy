import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class GenerateCupStickerDto {
  @ApiProperty({ description: 'AI模型ID' })
  @IsString()
  @IsNotEmpty()
  modelId: string;

  @ApiProperty({ description: '模板ID' })
  @IsString()
  @IsNotEmpty()
  templateId: string;

  @ApiProperty({ description: '原始图片URL' })
  @IsString()
  @IsNotEmpty()
  originalImageUrl: string;
}