import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { StickerService } from './sticker.service';
import { CreateStickerDto } from './dto/create-sticker.dto';
import { UpdateStickerDto } from './dto/update-sticker.dto';

@ApiTags('贴纸')
@Controller('stickers')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class StickerController {
  constructor(private readonly stickerService: StickerService) {}

  @Get()
  @ApiOperation({ summary: '获取贴纸列表' })
  async findAll(@Query('enabled') enabled?: string) {
    const enabledOnly = enabled !== 'false';
    return this.stickerService.findAll(enabledOnly);
  }

  @Get(':id')
  @ApiOperation({ summary: '获取贴纸详情' })
  async findOne(@Param('id') id: string) {
    return this.stickerService.findById(id);
  }

  @Post()
  @ApiOperation({ summary: '创建贴纸' })
  async create(@Body() createStickerDto: CreateStickerDto) {
    return this.stickerService.create(createStickerDto);
  }

  @Patch(':id')
  @ApiOperation({ summary: '更新贴纸' })
  async update(
    @Param('id') id: string,
    @Body() updateStickerDto: UpdateStickerDto,
  ) {
    return this.stickerService.update(id, updateStickerDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: '删除贴纸' })
  async remove(@Param('id') id: string) {
    await this.stickerService.delete(id);
    return { success: true };
  }
}