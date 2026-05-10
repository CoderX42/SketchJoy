import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum AiModelProvider {
  WANXiang = 'wanxiang',
  STABLE_DIFFUSION = 'stable_diffusion',
  MIDJOURNEY = 'midjourney',
}

@Entity('ai_models')
export class AIModel {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  code: string;

  @Column()
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'enum', enum: AiModelProvider, default: AiModelProvider.WANXiang })
  provider: AiModelProvider;

  @Column({ type: 'int', default: 1, name: 'points_cost' })
  pointsCost: number;

  @Column({ default: true })
  enabled: boolean;

  @Column({ nullable: true, name: 'api_config', type: 'json' })
  apiConfig: Record<string, string>;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}