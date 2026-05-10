import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from './user.entity';

export enum PointType {
  EARN = 'earn',
  CONSUME = 'consume',
}

export enum PointSource {
  DAILY_FREE = 'daily_free',
  AI_GENERATE = 'ai_generate',
  RECHARGE = 'recharge',
  INVITE_REWARD = 'invite_reward',
  GALLERY_PUBLISH = 'gallery_publish',
  ORDER = 'order',
}

@Entity('point_records')
export class PointRecord {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id' })
  userId: string;

  @Column({ type: 'enum', enum: PointType })
  type: PointType;

  @Column({ type: 'int' })
  amount: number;

  @Column({ type: 'enum', enum: PointSource })
  source: PointSource;

  @Column({ nullable: true, name: 'model_id' })
  modelId: string;

  @Column({ nullable: true, name: 'order_id' })
  orderId: string;

  @Column({ nullable: true, name: 'related_user_id' })
  relatedUserId: string;

  @Column({ nullable: true })
  description: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ManyToOne(() => User, (user) => user.pointRecords)
  @JoinColumn({ name: 'user_id' })
  user: User;
}