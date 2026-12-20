import { Injectable, NotFoundException } from '@nestjs/common';
import { PostStatus, Prisma } from '@prisma/client';
import { toVietnameseSlug } from '../../common/utils/slug.util';
import { PrismaService } from '../../database/prisma.service';
import { CreatePostDto } from './dto/create-post.dto';
import { QueryPostDto } from './dto/query-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: QueryPostDto, onlyPublished = true) {
    const { page, limit, search, categorySlug, status } = query;
    const skip = (page - 1) * limit;

    const where: Prisma.PostWhereInput = {
      status: onlyPublished ? PostStatus.PUBLISHED : status,
      ...(categorySlug ? { category: { slug: categorySlug } } : {}),
      ...(search
        ? {
            OR: [
              { title: { contains: search, mode: 'insensitive' } },
              { summary: { contains: search, mode: 'insensitive' } },
            ],
          }
        : {}),
    };

    const [items, total] = await Promise.all([
      this.prisma.post.findMany({
        where,
        skip,
        take: limit,
        orderBy: [{ isFeatured: 'desc' }, { publishedAt: 'desc' }, { createdAt: 'desc' }],
        include: {
          category: { select: { id: true, name: true, slug: true } },
          author: { select: { id: true, fullName: true, position: true } },
        },
      }),
      this.prisma.post.count({ where }),
    ]);

    return {
      items,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findBySlug(slug: string, onlyPublished = true) {
    const post = await this.prisma.post.findFirst({
      where: {
        slug,
        ...(onlyPublished ? { status: PostStatus.PUBLISHED } : {}),
      },
      include: {
        category: { select: { id: true, name: true, slug: true } },
        author: { select: { id: true, fullName: true, position: true } },
      },
    });

    if (!post) {
      throw new NotFoundException('Không tìm thấy bài viết');
    }

    return post;
  }

  async create(dto: CreatePostDto, authorId: string) {
    const baseSlug = toVietnameseSlug(dto.title) || 'bai-viet';
    const existing = await this.prisma.post.findUnique({ where: { slug: baseSlug } });
    const slug = existing ? `${baseSlug}-${Date.now().toString(36)}` : baseSlug;
    const status = dto.status ?? PostStatus.DRAFT;

    return this.prisma.post.create({
      data: {
        title: dto.title.trim(),
        slug,
        summary: dto.summary.trim(),
        content: dto.content,
        thumbnailUrl: dto.thumbnailUrl?.trim(),
        status,
        isFeatured: dto.isFeatured ?? false,
        publishedAt: status === PostStatus.PUBLISHED ? new Date() : null,
        categoryId: dto.categoryId,
        authorId,
      },
      include: {
        category: { select: { id: true, name: true, slug: true } },
        author: { select: { id: true, fullName: true, position: true } },
      },
    });
  }

  async update(id: string, dto: UpdatePostDto) {
    const existing = await this.prisma.post.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Không tìm thấy bài viết cần cập nhật');
    }

    const publishedAt =
      dto.status === PostStatus.PUBLISHED && !existing.publishedAt
        ? new Date()
        : existing.publishedAt;

    return this.prisma.post.update({
      where: { id },
      data: {
        ...(dto.title ? { title: dto.title.trim() } : {}),
        ...(dto.summary ? { summary: dto.summary.trim() } : {}),
        ...(dto.content ? { content: dto.content } : {}),
        ...(dto.categoryId ? { categoryId: dto.categoryId } : {}),
        ...(dto.thumbnailUrl !== undefined ? { thumbnailUrl: dto.thumbnailUrl } : {}),
        ...(dto.isFeatured !== undefined ? { isFeatured: dto.isFeatured } : {}),
        ...(dto.status ? { status: dto.status, publishedAt } : {}),
      },
      include: {
        category: { select: { id: true, name: true, slug: true } },
        author: { select: { id: true, fullName: true, position: true } },
      },
    });
  }

  async remove(id: string) {
    const existing = await this.prisma.post.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Không tìm thấy bài viết cần xóa');
    }

    await this.prisma.post.delete({ where: { id } });
    return { deleted: true, id };
  }
}
