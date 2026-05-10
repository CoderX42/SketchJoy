import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BrandTemplate } from '../../entities/brand-template.entity';
import { CreateTemplateDto } from './dto/create-template.dto';
import { UpdateTemplateDto } from './dto/update-template.dto';

@Injectable()
export class TemplateService {
  constructor(
    @InjectRepository(BrandTemplate)
    private templateRepository: Repository<BrandTemplate>,
  ) {}

  async findAll(enabledOnly = true): Promise<BrandTemplate[]> {
    const where = enabledOnly ? { enabled: true } : {};
    return this.templateRepository.find({
      where,
      order: { sort: 'ASC', createdAt: 'DESC' },
    });
  }

  async findById(id: string): Promise<BrandTemplate> {
    const template = await this.templateRepository.findOne({ where: { id } });
    if (!template) {
      throw new NotFoundException('品牌模板不存在');
    }
    return template;
  }

  async findByCode(code: string): Promise<BrandTemplate> {
    const template = await this.templateRepository.findOne({ where: { code } });
    if (!template) {
      throw new NotFoundException('品牌模板不存在');
    }
    return template;
  }

  async create(createTemplateDto: CreateTemplateDto): Promise<BrandTemplate> {
    const template = this.templateRepository.create(createTemplateDto);
    return this.templateRepository.save(template);
  }

  async update(id: string, updateTemplateDto: UpdateTemplateDto): Promise<BrandTemplate> {
    const template = await this.findById(id);
    Object.assign(template, updateTemplateDto);
    return this.templateRepository.save(template);
  }

  async delete(id: string): Promise<void> {
    const template = await this.findById(id);
    await this.templateRepository.remove(template);
  }
}