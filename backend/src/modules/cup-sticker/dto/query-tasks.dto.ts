import { IsString, IsOptional, IsEnum, IsInt, Min } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { TaskStatus } from '../../../entities/cup-sticker-record.entity';

export class QueryTasksDto {
  @ApiPropertyOptional({ description: '任务状态', enum: TaskStatus })
  @IsString()
  @IsOptional()
  status?: TaskStatus;

  @ApiPropertyOptional({ description: '页码', minimum: 1 })
  @IsInt()
  @Min(1)
  @IsOptional()
  @Type(() => Number)
  page?: number = 1;

  @ApiPropertyOptional({ description: '每页数量', minimum: 1 })
  @IsInt()
  @Min(1)
  @IsOptional()
  @Type(() => Number)
  pageSize?: number = 20;
}