import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InviteRecord } from '../../entities/invite-record.entity';
import { User } from '../../entities/user.entity';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class InviteService {
  constructor(
    @InjectRepository(InviteRecord)
    private inviteRecordRepository: Repository<InviteRecord>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async getInviteLink(userId: string, inviteCode?: string): Promise<{
    inviteCode: string;
    inviteUrl: string;
    totalInvites: number;
    totalReward: number;
  }> {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('用户不存在');
    }

    // 使用现有邀请码或生成新的
    const code = inviteCode || user.id.substring(0, 8) + uuidv4().substring(0, 8);

    // 构建邀请链接（实际项目可能使用配置的前缀）
    const inviteUrl = `https://sketchjoy.com/invite/${code}`;

    return {
      inviteCode: code,
      inviteUrl,
      totalInvites: user.totalInvites,
      totalReward: user.totalInvites * 5, // 每次邀请获得5积分
    };
  }

  async getInviteRecords(userId: string): Promise<InviteRecord[]> {
    return this.inviteRecordRepository.find({
      where: { inviterId: userId },
      relations: ['invitee'],
      order: { createdAt: 'DESC' },
    });
  }

  async claimInviteReward(userId: string, recordId: string): Promise<InviteRecord> {
    const record = await this.inviteRecordRepository.findOne({
      where: { id: recordId, inviterId: userId },
    });

    if (!record) {
      throw new NotFoundException('邀请记录不存在');
    }

    if (record.rewardClaimed) {
      throw new NotFoundException('奖励已领取');
    }

    // 发放奖励
    await this.userRepository.increment({ id: userId }, 'points', record.inviterReward);

    record.rewardClaimed = true;
    return this.inviteRecordRepository.save(record);
  }
}