import { NotFoundException } from '@nestjs/common';
import { PostStatus } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { PostsService } from './posts.service';

describe('PostsService', () => {
  const mockPrisma = {
    post: {
      findMany: jest.fn(),
      count: jest.fn(),
      findFirst: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
    },
  };

  const service = new PostsService(mockPrisma as unknown as PrismaService);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('returns paginated published posts', async () => {
    mockPrisma.post.findMany.mockResolvedValue([{ id: '1', title: 'Tin tức 1' }]);
    mockPrisma.post.count.mockResolvedValue(1);

    const result = await service.findAll({ page: 1, limit: 10 }, true);

    expect(mockPrisma.post.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: expect.objectContaining({ status: PostStatus.PUBLISHED }),
        skip: 0,
        take: 10,
      }),
    );
    expect(result.meta).toEqual({
      page: 1,
      limit: 10,
      total: 1,
      totalPages: 1,
    });
  });

  it('throws NotFoundException when post slug does not exist', async () => {
    mockPrisma.post.findFirst.mockResolvedValue(null);

    await expect(service.findBySlug('khong-ton-tai', true)).rejects.toThrow(NotFoundException);
  });
});
