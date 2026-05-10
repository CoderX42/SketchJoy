import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from './user.entity';

@Entity('invite_records')
export class InviteRecord {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'inviter_id' })
  inviterId: string;

  @Column({ name: 'invitee_id' })
  inviteeId: string;

  @Column({ name: 'invite_code' })
  inviteCode: string;

  @Column({ type: 'int', default: 5, name: 'inviter_reward' })
  inviterReward: number;

  @Column({ type: 'int', default: 3, name: 'invitee_reward' })
  inviteeReward: number;

  @Column({ default: false, name: 'reward_claimed' })
  rewardClaimed: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ManyToOne(() => User, (user) => user.inviteRecords)
  @JoinColumn({ name: 'inviter_id' })
  inviter: User;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'invitee_id' })
  invitee: User;
}