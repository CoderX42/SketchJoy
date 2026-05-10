import { IsString, IsOptional, IsInt, IsBoolean } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateTemplateDto {
  @ApiProperty({ description: '模板名称' })
  @IsString()
  name: string;

  @ApiProperty({ description: '模板代码（唯一）' })
  @IsString()
  code: string;

  @ApiPropertyOptional({ description: '品牌Logo URL' })
  @IsString()
  @IsOptional()
  logoUrl?: string;

  @ApiProperty({ description: '背景图URL' })
  @IsString()
  backgroundUrl: string;

  @ApiPropertyOptional({ description: '排序值' })
  @IsInt()
  @IsOptional()
  sort?: number;

  @ApiPropertyOptional({ description: '是否启用' })
  @IsBoolean()
  @IsOptional()
  enabled?: boolean;
}