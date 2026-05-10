import { IsString, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class UploadDto {
  @ApiPropertyOptional({ description: '文件类型', default: 'image' })
  @IsString()
  @IsOptional()
  type?: string = 'image';

  @ApiPropertyOptional({ description: '子目录' })
  @IsString()
  @IsOptional()
  folder?: string;
}