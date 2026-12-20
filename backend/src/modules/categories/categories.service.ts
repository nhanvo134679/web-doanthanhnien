import { ConflictException, Injectable } from '@nestjs/common';
import { CategoryType } from '@prisma/client';
import { toVietnameseSlug } from '../../common/utils/slug.util';
import { PrismaService } from '../../database/prisma.service';
import { CreateCategoryDto } from './dto/create-category.dto';

@Injectable()
export class CategoriesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(type?: CategoryType) {
    return this.prisma.category.findMany({
      where: type ? { type } : undefined,
      orderBy: { name: 'asc' },
    });
  }

  async create(dto: CreateCategoryDto) {
    const slug = toVietnameseSlug(dto.name);
    const existing = await this.prisma.category.findUnique({ where: { slug } });
    if (existing) {
      throw new ConflictException('Chuyên mục với tên tương tự đã tồn tại');
    }

    return this.prisma.category.create({
      data: {
        name: dto.name.trim(),
        slug,
        type: dto.type ?? CategoryType.POST,
        description: dto.description?.trim(),
      },
    });
  }
}
