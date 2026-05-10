import { IsString, IsOptional, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCommentDto {
  @ApiProperty({ description: '作品ID' })
  @IsString()
  postId: string;

  @ApiPropertyOptional({ description: '父评论ID（回复评论）' })
  @IsString()
  @IsOptional()
  parentId?: string;

  @ApiProperty({ description: '评论内容' })
  @IsString()
  @MaxLength(500)
  content: string;
}