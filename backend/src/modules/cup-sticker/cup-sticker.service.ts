import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { CupStickerRecord, TaskStatus } from '../../entities/cup-sticker-record.entity';
import { User } from '../../entities/user.entity';
import { AIModel } from '../../entities/ai-model.entity';
import { PointRecord, PointType, PointSource } from '../../entities/point-record.entity';
import { WanxiangService } from '../../common/services/wanxiang.service';
import { GenerateCupStickerDto } from './dto/generate-cup-sticker.dto';

@Injectable()
export class CupStickerService {
  constructor(
    @InjectRepository(CupStickerRecord)
    private cupStickerRepository: Repository<CupStickerRecord>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(AIModel)
    private aiModelRepository: Repository<AIModel>,
    private wanxiangService: WanxiangService,
    private dataSource: DataSource,
  ) {}

  async generate(userId: string, dto: GenerateCupStickerDto) {
    const { modelId, templateId, originalImageUrl } = dto;

    const model = await this.aiModelRepository.findOne({ where: { id: modelId, enabled: true } });
    if (!model) {
      throw new BadRequestException('AI模型不存在或已禁用');
    }

    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new BadRequestException('用户不存在');
    }

    const pointsCost = model.pointsCost;
    if (user.points < pointsCost) {
      throw new BadRequestException('积分不足');
    }

    const record = this.cupStickerRepository.create({
      userId,
      modelId,
      templateId,
      originalImageUrl,
      pointsCost,
      status: TaskStatus.PENDING,
    });
    await this.cupStickerRepository.save(record);

    this.dataSource.transaction(async (manager) => {
      await manager.decrement(User, { id: userId }, 'points', pointsCost);

      const pointRecord = manager.create(PointRecord, {
        userId,
        type: PointType.CONSUME,
        amount: pointsCost,
        source: PointSource.AI_GENERATE,
        modelId,
        description: `生成杯贴使用 ${model.name}`,
      });
      await manager.save(pointRecord);
    });

    try {
      const result = await this.wanxiangService.generateSketch(originalImageUrl, model.code);

      record.resultImageUrl = result.imageUrl;
      record.taskId = result.taskId;
      record.status = TaskStatus.COMPLETED;
      record.completedAt = new Date();
      await this.cupStickerRepository.save(record);

      return {
        taskId: record.id,
        status: TaskStatus.COMPLETED,
        resultImageUrl: result.imageUrl,
      };
    } catch (error) {
      record.status = TaskStatus.FAILED;
      record.failReason = error instanceof Error ? error.message : '生成失败';
      await this.cupStickerRepository.save(record);
      throw error;
    }
  }

  async getTaskStatus(taskId: string) {
    const record = await this.cupStickerRepository.findOne({ where: { id: taskId } });
    if (!record) {
      throw new BadRequestException('任务不存在');
    }
    return {
      taskId: record.id,
      status: record.status,
      resultImageUrl: record.resultImageUrl,
      failReason: record.failReason,
    };
  }

  async getRecords(userId: string, page = 1, pageSize = 20) {
    const [list, total] = await this.cupStickerRepository.findAndCount({
      where: { userId },
      order: { createdAt: 'DESC' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    });

    return {
      list,
      pagination: { page, pageSize, total },
    };
  }
}