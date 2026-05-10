import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { GalleryPost } from '../../entities/gallery-post.entity';
import { GalleryLike } from '../../entities/gallery-like.entity';
import { GalleryFavorite } from '../../entities/gallery-favorite.entity';
import { GalleryComment } from '../../entities/gallery-comment.entity';
import { User } from '../../entities/user.entity';
import { PointRecord, PointType, PointSource } from '../../entities/point-record.entity';
import { CreatePostDto } from './dto/create-post.dto';
import { QueryPostsDto, SortBy, SortOrder } from './dto/query-posts.dto';
import { CreateCommentDto } from './dto/create-comment.dto';

@Injectable()
export class GalleryService {
  constructor(
    @InjectRepository(GalleryPost)
    private postRepository: Repository<GalleryPost>,
    @InjectRepository(GalleryLike)
    private likeRepository: Repository<GalleryLike>,
    @InjectRepository(GalleryFavorite)
    private favoriteRepository: Repository<GalleryFavorite>,
    @InjectRepository(GalleryComment)
    private commentRepository: Repository<GalleryComment>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(PointRecord)
    private pointRecordRepository: Repository<PointRecord>,
    private dataSource: DataSource,
  ) {}

  async getPosts(query: QueryPostsDto) {
    const { page = 1, pageSize = 20, keyword, userId, sortBy, sortOrder, isHot } = query;

    const queryBuilder = this.postRepository
      .createQueryBuilder('post')
      .leftJoinAndSelect('post.user', 'user')
      .where('post.status = :status', { status: 'published' });

    if (keyword) {
      queryBuilder.andWhere(
        '(post.title LIKE :keyword OR post.description LIKE :keyword)',
        { keyword: `%${keyword}%` },
      );
    }

    if (userId) {
      queryBuilder.andWhere('post.userId = :userId', { userId });
    }

    if (isHot) {
      queryBuilder.andWhere('post.isHot = :isHot', { isHot: true });
    }

    const sortField = sortBy === SortBy.LIKE_COUNT ? 'post.likeCount' :
                      sortBy === SortBy.VIEW_COUNT ? 'post.viewCount' : 'post.createdAt';

    queryBuilder.orderBy(sortField, sortOrder);
    queryBuilder.skip((page - 1) * pageSize).take(pageSize);

    const [list, total] = await queryBuilder.getManyAndCount();

    return {
      list,
      pagination: { page, pageSize, total },
    };
  }

  async getPostById(id: string, userId?: string) {
    const post = await this.postRepository.findOne({
      where: { id },
      relations: ['user'],
    });

    if (!post) {
      throw new NotFoundException('作品不存在');
    }

    // 增加浏览次数
    await this.postRepository.increment({ id }, 'viewCount', 1);

    // 检查是否点赞和收藏
    let isLiked = false;
    let isFavorited = false;

    if (userId) {
      const like = await this.likeRepository.findOne({ where: { postId: id, userId } });
      isLiked = !!like;

      const favorite = await this.favoriteRepository.findOne({ where: { postId: id, userId } });
      isFavorited = !!favorite;
    }

    return {
      ...post,
      isLiked,
      isFavorited,
    };
  }

  async createPost(userId: string, dto: CreatePostDto) {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new BadRequestException('用户不存在');
    }

    const post = this.postRepository.create({
      userId,
      cupStickerId: dto.cupStickerId,
      title: dto.title,
      description: dto.description,
      coverImageUrl: dto.coverImageUrl,
      tags: dto.tags || [],
      status: 'published',
      publishedAt: new Date(),
    });

    const savedPost = await this.postRepository.save(post);

    // 发布作品奖励积分
    await this.dataSource.transaction(async (manager) => {
      await manager.increment(User, { id: userId }, 'points', 5);

      const record = manager.create(PointRecord, {
        userId,
        type: PointType.EARN,
        amount: 5,
        source: PointSource.PUBLISH_GALLERY,
        description: '发布作品奖励',
      });
      await manager.save(record);
    });

    return savedPost;
  }

  async like(userId: string, postId: string) {
    const post = await this.postRepository.findOne({ where: { id: postId } });
    if (!post) {
      throw new NotFoundException('作品不存在');
    }

    const existingLike = await this.likeRepository.findOne({ where: { postId, userId } });
    if (existingLike) {
      throw new BadRequestException('已经点赞过了');
    }

    await this.dataSource.transaction(async (manager) => {
      const like = manager.create(GalleryLike, { postId, userId });
      await manager.save(like);

      await manager.increment(GalleryPost, { id: postId }, 'likeCount', 1);
    });

    return { success: true };
  }

  async unlike(userId: string, postId: string) {
    const like = await this.likeRepository.findOne({ where: { postId, userId } });
    if (!like) {
      throw new BadRequestException('未点赞');
    }

    await this.dataSource.transaction(async (manager) => {
      await manager.delete(GalleryLike, { id: like.id });
      await manager.decrement(GalleryPost, { id: postId }, 'likeCount', 1);
    });

    return { success: true };
  }

  async favorite(userId: string, postId: string) {
    const post = await this.postRepository.findOne({ where: { id: postId } });
    if (!post) {
      throw new NotFoundException('作品不存在');
    }

    const existing = await this.favoriteRepository.findOne({ where: { postId, userId } });
    if (existing) {
      throw new BadRequestException('已经收藏过了');
    }

    const favorite = this.favoriteRepository.create({ postId, userId });
    await this.favoriteRepository.save(favorite);

    return { success: true };
  }

  async unfavorite(userId: string, postId: string) {
    const favorite = await this.favoriteRepository.findOne({ where: { postId, userId } });
    if (!favorite) {
      throw new BadRequestException('未收藏');
    }

    await this.favoriteRepository.delete(favorite.id);

    return { success: true };
  }

  async comment(userId: string, dto: CreateCommentDto) {
    const post = await this.postRepository.findOne({ where: { id: dto.postId } });
    if (!post) {
      throw new NotFoundException('作品不存在');
    }

    const comment = this.commentRepository.create({
      userId,
      postId: dto.postId,
      parentId: dto.parentId,
      content: dto.content,
    });

    const savedComment = await this.commentRepository.save(comment);

    // 增加评论数
    await this.postRepository.increment({ id: dto.postId }, 'commentCount', 1);

    return savedComment;
  }

  async getComments(postId: string, page = 1, pageSize = 20) {
    const [list, total] = await this.commentRepository.findAndCount({
      where: { postId },
      relations: ['user'],
      order: { createdAt: 'DESC' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    });

    return {
      list,
      pagination: { page, pageSize, total },
    };
  }

  async getUserFavorites(userId: string, page = 1, pageSize = 20) {
    const [list, total] = await this.favoriteRepository.findAndCount({
      where: { userId },
      relations: ['post', 'post.user'],
      order: { createdAt: 'DESC' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    });

    return {
      list: list.map((f) => f.post),
      pagination: { page, pageSize, total },
    };
  }

  async getUserPosts(userId: string, page = 1, pageSize = 20) {
    const [list, total] = await this.postRepository.findAndCount({
      where: { userId, status: 'published' },
      relations: ['user'],
      order: { createdAt: 'DESC' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    });

    return {
      list,
      pagination: { page, pageSize, total },
    };
  }
}