import { Injectable, UnauthorizedException, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { User, UserRole, VipLevel } from '../../entities/user.entity';
import { PointRecord, PointType, PointSource } from '../../entities/point-record.entity';
import { LoginDto } from './dto/login.dto';
import { WechatService } from './wechat.service';

export interface LoginResult {
  accessToken: string;
  user: {
    id: string;
    openid: string;
    nickname: string;
    avatarUrl: string;
    points: number;
    vipLevel: VipLevel;
  };
}

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private jwtService: JwtService,
    private configService: ConfigService,
    private wechatService: WechatService,
    private dataSource: DataSource,
  ) {}

  async login(loginDto: LoginDto): Promise<LoginResult> {
    const { code, inviteCode } = loginDto;

    let openid: string;
    try {
      openid = await this.wechatService.getOpenid(code);
    } catch (error) {
      this.logger.error(`微信登录失败: ${error}`);
      throw new UnauthorizedException('微信登录失败');
    }

    let user = await this.userRepository.findOne({ where: { openid } });

    if (!user) {
      user = await this.registerUser(openid, inviteCode);
    }

    const payload = { userId: user.id, openid: user.openid, role: user.role };
    const accessToken = this.jwtService.sign(payload);

    return {
      accessToken,
      user: {
        id: user.id,
        openid: user.openid,
        nickname: user.nickname,
        avatarUrl: user.avatarUrl,
        points: user.points,
        vipLevel: user.vipLevel,
      },
    };
  }

  private async registerUser(openid: string, inviteCode?: string): Promise<User> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const user = queryRunner.manager.create(User, {
        openid,
        role: UserRole.USER,
        vipLevel: VipLevel.NONE,
        points: 0,
        dailyFreeCount: 3,
      });
      await queryRunner.manager.save(user);

      if (inviteCode) {
        const inviter = await queryRunner.manager.findOne(User, {
          where: { id: inviteCode },
        });
        if (inviter) {
          const inviterReward = 5;
          const inviteeReward = 3;

          await queryRunner.manager.increment(User, { id: inviter.id }, 'points', inviterReward);
          await queryRunner.manager.increment(User, { id: user.id }, 'points', inviteeReward);
          await queryRunner.manager.increment(User, { id: inviter.id }, 'totalInvites', 1);

          const inviterRecord = queryRunner.manager.create(PointRecord, {
            userId: inviter.id,
            type: PointType.EARN,
            amount: inviterReward,
            source: PointSource.INVITE_REWARD,
            relatedUserId: user.id,
            description: `邀请用户 ${user.id} 注册`,
          });
          await queryRunner.manager.save(inviterRecord);

          const inviteeRecord = queryRunner.manager.create(PointRecord, {
            userId: user.id,
            type: PointType.EARN,
            amount: inviteeReward,
            source: PointSource.INVITE_REWARD,
            relatedUserId: inviter.id,
            description: `通过邀请码 ${inviteCode} 注册`,
          });
          await queryRunner.manager.save(inviteeRecord);
        }
      }

      await queryRunner.commitTransaction();
      return user;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async validateUser(userId: string): Promise<User | null> {
    return this.userRepository.findOne({ where: { id: userId } });
  }
}