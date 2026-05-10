import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { PointRecord, PointType, PointSource } from '../../entities/point-record.entity';
import { User } from '../../entities/user.entity';
import { DeductPointsDto } from './dto/deduct-points.dto';
import { RechargePointsDto } from './dto/recharge-points.dto';

@Injectable()
export class PointsService {
  constructor(
    @InjectRepository(PointRecord)
    private pointRecordRepository: Repository<PointRecord>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private dataSource: DataSource,
  ) {}

  async getRecords(userId: string, page = 1, pageSize = 20) {
    const [list, total] = await this.pointRecordRepository.findAndCount({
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

  async deduct(userId: string, dto: DeductPointsDto) {
    const { amount, modelId, description } = dto;

    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new BadRequestException('用户不存在');
    }

    if (user.points < amount) {
      throw new BadRequestException('积分不足');
    }

    await this.dataSource.transaction(async (manager) => {
      await manager.decrement(User, { id: userId }, 'points', amount);

      const record = manager.create(PointRecord, {
        userId,
        type: PointType.CONSUME,
        amount,
        source: PointSource.AI_GENERATE,
        modelId,
        description: description || `使用AI模型 ${modelId}`,
      });
      await manager.save(record);
    });

    return { success: true };
  }

  async recharge(userId: string, dto: RechargePointsDto) {
    const { amount, orderId } = dto;

    await this.dataSource.transaction(async (manager) => {
      await manager.increment(User, { id: userId }, 'points', amount);

      const record = manager.create(PointRecord, {
        userId,
        type: PointType.EARN,
        amount,
        source: PointSource.RECHARGE,
        orderId,
        description: '积分充值',
      });
      await manager.save(record);
    });

    return { success: true };
  }

  async earnDailyFree(userId: string) {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new BadRequestException('用户不存在');
    }

    if (user.dailyFreeCount > 0) {
      throw new BadRequestException('今日免费次数已用完');
    }

    await this.dataSource.transaction(async (manager) => {
      await manager.decrement(User, { id: userId }, 'dailyFreeCount', 1);

      const record = manager.create(PointRecord, {
        userId,
        type: PointType.CONSUME,
        amount: 0,
        source: PointSource.DAILY_FREE,
        description: '每日免费次数',
      });
      await manager.save(record);
    });

    return { success: true, remainingFree: user.dailyFreeCount - 1 };
  }
}