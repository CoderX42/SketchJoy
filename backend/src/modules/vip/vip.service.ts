import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { VipPackage, VipPackageType } from '../../entities/vip-package.entity';
import { User, VipLevel } from '../../entities/user.entity';
import { BuyVipDto } from './dto/buy-vip.dto';

@Injectable()
export class VipService {
  constructor(
    @InjectRepository(VipPackage)
    private vipPackageRepository: Repository<VipPackage>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async getVipPackages(): Promise<VipPackage[]> {
    return this.vipPackageRepository.find({
      where: { enabled: true },
      order: { validDays: 'ASC' },
    });
  }

  async getVipPackageByType(type: VipPackageType): Promise<VipPackage> {
    const vipPackage = await this.vipPackageRepository.findOne({ where: { type } });
    if (!vipPackage) {
      throw new NotFoundException('VIP套餐不存在');
    }
    return vipPackage;
  }

  async getUserVipStatus(userId: string): Promise<{
    vipLevel: VipLevel;
    vipExpireTime: Date | null;
    isActive: boolean;
  }> {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('用户不存在');
    }

    const isActive = user.vipExpireTime ? new Date(user.vipExpireTime) > new Date() : false;

    return {
      vipLevel: user.vipLevel,
      vipExpireTime: user.vipExpireTime,
      isActive,
    };
  }

  async buyVip(userId: string, buyVipDto: BuyVipDto): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('用户不存在');
    }

    const vipPackage = await this.getVipPackageByType(buyVipDto.type);

    // 计算VIP过期时间
    const now = new Date();
    let expireTime: Date;

    if (user.vipExpireTime && new Date(user.vipExpireTime) > now) {
      // 已有VIP，在现有基础上续期
      expireTime = new Date(user.vipExpireTime);
      expireTime.setDate(expireTime.getDate() + vipPackage.validDays);
    } else {
      // 没有VIP或已过期，从现在开始计算
      expireTime = new Date(now);
      expireTime.setDate(expireTime.getDate() + vipPackage.validDays);
    }

    user.vipLevel = this.mapTypeToLevel(buyVipDto.type);
    user.vipExpireTime = expireTime;

    return this.userRepository.save(user);
  }

  private mapTypeToLevel(type: VipPackageType): VipLevel {
    switch (type) {
      case VipPackageType.MONTHLY:
        return VipLevel.MONTHLY;
      case VipPackageType.QUARTERLY:
        return VipLevel.QUARTERLY;
      case VipPackageType.YEARLY:
        return VipLevel.YEARLY;
      default:
        return VipLevel.NONE;
    }
  }
}