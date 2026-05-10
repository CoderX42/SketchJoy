import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { PointRecord } from './point-record.entity';
import { CupStickerRecord } from './cup-sticker-record.entity';
import { GalleryPost } from './gallery-post.entity';
import { InviteRecord } from './invite-record.entity';
import { Order } from './order.entity';

export enum UserRole {
  USER = 'user',
  VIP = 'vip',
  ADMIN = 'admin',
}

export enum VipLevel {
  NONE = 'none',
  MONTHLY = 'monthly',
  QUARTERLY = 'quarterly',
  YEARLY = 'yearly',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'openid', unique: true, nullable: true })
  openid: string;

  @Column({ name: 'nickname', nullable: true })
  nickname: string;

  @Column({ name: 'avatar_url', nullable: true })
  avatarUrl: string;

  @Column({ type: 'int', default: 0, name: 'points' })
  points: number;

  @Column({ type: 'enum', enum: UserRole, default: UserRole.USER })
  role: UserRole;

  @Column({ type: 'enum', enum: VipLevel, default: VipLevel.NONE, name: 'vip_level' })
  vipLevel: VipLevel;

  @Column({ type: 'datetime', nullable: true, name: 'vip_expire_time' })
  vipExpireTime: Date;

  @Column({ type: 'int', default: 0, name: 'total_invites' })
  totalInvites: number;

  @Column({ type: 'int', default: 0, name: 'daily_free_count' })
  dailyFreeCount: number;

  @Column({ type: 'date', nullable: true, name: 'last_free_reset_date' })
  lastFreeResetDate: string;

  @Column({ default: false, name: 'is_deleted' })
  isDeleted: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @OneToMany(() => PointRecord, (record) => record.user)
  pointRecords: PointRecord[];

  @OneToMany(() => CupStickerRecord, (record) => record.user)
  cupStickerRecords: CupStickerRecord[];

  @OneToMany(() => GalleryPost, (post) => post.user)
  galleryPosts: GalleryPost[];

  @OneToMany(() => InviteRecord, (record) => record.inviter)
  inviteRecords: InviteRecord[];
}