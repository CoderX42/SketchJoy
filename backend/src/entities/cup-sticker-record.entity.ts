import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from './user.entity';

export enum TaskStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
}

@Entity('cup_sticker_records')
export class CupStickerRecord {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id' })
  userId: string;

  @Column({ name: 'model_id' })
  modelId: string;

  @Column({ name: 'template_id' })
  templateId: string;

  @Column({ name: 'original_image_url', nullable: true })
  originalImageUrl: string;

  @Column({ name: 'result_image_url', nullable: true })
  resultImageUrl: string;

  @Column({ type: 'enum', enum: TaskStatus, default: TaskStatus.PENDING })
  status: TaskStatus;

  @Column({ type: 'int', default: 0, name: 'points_cost' })
  pointsCost: number;

  @Column({ nullable: true, name: 'task_id' })
  taskId: string;

  @Column({ nullable: true, name: 'fail_reason' })
  failReason: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ type: 'datetime', nullable: true, name: 'completed_at' })
  completedAt: Date;

  @ManyToOne(() => User, (user) => user.cupStickerRecords)
  @JoinColumn({ name: 'user_id' })
  user: User;
}