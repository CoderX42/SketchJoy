import { IsInt, IsOptional, IsString, IsEnum, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum SortBy {
  CREATED_AT = 'createdAt',
  LIKE_COUNT = 'likeCount',
  VIEW_COUNT = 'viewCount',
}

export enum SortOrder {
  DESC = 'DESC',
  ASC = 'ASC',
}

export class QueryPostsDto {
  @ApiPropertyOptional({ default: 1, description: '页码' })
  @IsInt()
  @IsOptional()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({ default: 20, description: '每页数量' })
  @IsInt()
  @IsOptional()
  @Min(1)
  pageSize?: number = 20;

  @ApiPropertyOptional({ description: '搜索关键词' })
  @IsString()
  @IsOptional()
  keyword?: string;

  @ApiPropertyOptional({ description: '用户ID' })
  @IsString()
  @IsOptional()
  userId?: string;

  @ApiPropertyOptional({ enum: SortBy, default: SortBy.CREATED_AT, description: '排序字段' })
  @IsEnum(SortBy)
  @IsOptional()
  sortBy?: SortBy = SortBy.CREATED_AT;

  @ApiPropertyOptional({ enum: SortOrder, default: SortOrder.DESC, description: '排序方向' })
  @IsEnum(SortOrder)
  @IsOptional()
  sortOrder?: SortOrder = SortOrder.DESC;

  @ApiPropertyOptional({ description: '只看热门' })
  @IsOptional()
  isHot?: boolean;
}