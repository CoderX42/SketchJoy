import { IsString, IsOptional, IsInt, IsBoolean } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateStickerDto {
  @ApiProperty({ description: '贴纸名称' })
  @IsString()
  name: string;

  @ApiPropertyOptional({ description: '贴纸描述' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ description: '贴纸图片URL' })
  @IsString()
  imageUrl: string;

  @ApiPropertyOptional({ description: '排序值' })
  @IsInt()
  @IsOptional()
  sort?: number;

  @ApiPropertyOptional({ description: '是否启用' })
  @IsBoolean()
  @IsOptional()
  enabled?: boolean;
}