import { IsString, IsOptional, IsArray, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePostDto {
  @ApiProperty({ description: '杯贴记录ID' })
  @IsString()
  cupStickerId: string;

  @ApiProperty({ description: '作品标题' })
  @IsString()
  @MaxLength(100)
  title: string;

  @ApiPropertyOptional({ description: '作品描述' })
  @IsString()
  @IsOptional()
  @MaxLength(500)
  description?: string;

  @ApiPropertyOptional({ description: '封面图片URL' })
  @IsString()
  coverImageUrl: string;

  @ApiPropertyOptional({ description: '标签列表' })
  @IsArray()
  @IsOptional()
  tags?: string[];
}