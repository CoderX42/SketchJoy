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
import { TemplateService } from './template.service';
import { CreateTemplateDto } from './dto/create-template.dto';
import { UpdateTemplateDto } from './dto/update-template.dto';

@ApiTags('品牌模板')
@Controller('templates')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class TemplateController {
  constructor(private readonly templateService: TemplateService) {}

  @Get()
  @ApiOperation({ summary: '获取品牌模板列表' })
  async findAll(@Query('enabled') enabled?: string) {
    const enabledOnly = enabled !== 'false';
    return this.templateService.findAll(enabledOnly);
  }

  @Get('codes/:code')
  @ApiOperation({ summary: '根据code获取品牌模板' })
  async findByCode(@Param('code') code: string) {
    return this.templateService.findByCode(code);
  }

  @Get(':id')
  @ApiOperation({ summary: '获取品牌模板详情' })
  async findOne(@Param('id') id: string) {
    return this.templateService.findById(id);
  }

  @Post()
  @ApiOperation({ summary: '创建品牌模板' })
  async create(@Body() createTemplateDto: CreateTemplateDto) {
    return this.templateService.create(createTemplateDto);
  }

  @Patch(':id')
  @ApiOperation({ summary: '更新品牌模板' })
  async update(
    @Param('id') id: string,
    @Body() updateTemplateDto: UpdateTemplateDto,
  ) {
    return this.templateService.update(id, updateTemplateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: '删除品牌模板' })
  async remove(@Param('id') id: string) {
    await this.templateService.delete(id);
    return { success: true };
  }
}