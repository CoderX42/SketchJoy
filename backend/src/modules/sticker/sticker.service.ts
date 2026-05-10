import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Sticker } from '../../entities/sticker.entity';
import { CreateStickerDto } from './dto/create-sticker.dto';
import { UpdateStickerDto } from './dto/update-sticker.dto';

@Injectable()
export class StickerService {
  constructor(
    @InjectRepository(Sticker)
    private stickerRepository: Repository<Sticker>,
  ) {}

  async findAll(enabledOnly = true): Promise<Sticker[]> {
    const where = enabledOnly ? { enabled: true } : {};
    return this.stickerRepository.find({
      where,
      order: { sort: 'ASC', createdAt: 'DESC' },
    });
  }

  async findById(id: string): Promise<Sticker> {
    const sticker = await this.stickerRepository.findOne({ where: { id } });
    if (!sticker) {
      throw new NotFoundException('贴纸不存在');
    }
    return sticker;
  }

  async create(createStickerDto: CreateStickerDto): Promise<Sticker> {
    const sticker = this.stickerRepository.create(createStickerDto);
    return this.stickerRepository.save(sticker);
  }

  async update(id: string, updateStickerDto: UpdateStickerDto): Promise<Sticker> {
    const sticker = await this.findById(id);
    Object.assign(sticker, updateStickerDto);
    return this.stickerRepository.save(sticker);
  }

  async delete(id: string): Promise<void> {
    const sticker = await this.findById(id);
    await this.stickerRepository.remove(sticker);
  }
}