import { Controller, Post, Get, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser, CurrentUserPayload } from '../../common/decorators/current-user.decorator';
import { CupStickerService } from './cup-sticker.service';
import { GenerateCupStickerDto } from './dto/generate-cup-sticker.dto';
import { QueryTasksDto } from './dto/query-tasks.dto';

@ApiTags('杯贴生成')
@Controller('cup-sticker')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class CupStickerController {
  constructor(private readonly cupStickerService: CupStickerService) {}

  @Post('generate')
  @ApiOperation({ summary: '生成杯贴' })
  async generate(
    @CurrentUser() user: CurrentUserPayload,
    @Body() dto: GenerateCupStickerDto,
  ) {
    return this.cupStickerService.generate(user.userId, dto);
  }

  @Get('tasks/:id')
  @ApiOperation({ summary: '查询任务状态' })
  async getTaskStatus(@Param('id') id: string) {
    return this.cupStickerService.getTaskStatus(id);
  }

  @Get('records')
  @ApiOperation({ summary: '获取生成记录' })
  async getRecords(
    @CurrentUser() user: CurrentUserPayload,
    @Query() query: QueryTasksDto,
  ) {
    return this.cupStickerService.getRecords(user.userId, query.page, query.pageSize);
  }
}