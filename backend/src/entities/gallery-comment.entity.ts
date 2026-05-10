import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from './user.entity';
import { GalleryPost } from './gallery-post.entity';

@Entity('gallery_comments')
export class GalleryComment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id' })
  userId: string;

  @Column({ name: 'post_id' })
  postId: string;

  @Column({ name: 'parent_id', nullable: true })
  parentId: string;

  @Column({ type: 'text' })
  content: string;

  @Column({ type: 'int', default: 0, name: 'like_count' })
  likeCount: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => GalleryPost)
  @JoinColumn({ name: 'post_id' })
  post: GalleryPost;

  @ManyToOne(() => GalleryComment)
  @JoinColumn({ name: 'parent_id' })
  parent: GalleryComment;
}