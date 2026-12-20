import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { CreateDocumentDto } from './dto/create-document.dto';
import { QueryDocumentDto } from './dto/query-document.dto';
import { UpdateDocumentDto } from './dto/update-document.dto';

@Injectable()
export class DocumentsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: QueryDocumentDto) {
    const { page, limit, search, categorySlug } = query;
    const skip = (page - 1) * limit;

    const where: Prisma.DocumentWhereInput = {
      ...(categorySlug ? { category: { slug: categorySlug } } : {}),
      ...(search
        ? {
            OR: [
              { title: { contains: search, mode: 'insensitive' } },
              { documentCode: { contains: search, mode: 'insensitive' } },
              { summary: { contains: search, mode: 'insensitive' } },
            ],
          }
        : {}),
    };

    const [items, total] = await Promise.all([
      this.prisma.document.findMany({
        where,
        skip,
        take: limit,
        orderBy: [{ issuedAt: 'desc' }, { createdAt: 'desc' }],
        include: {
          category: { select: { id: true, name: true, slug: true } },
          uploadedBy: { select: { id: true, fullName: true } },
        },
      }),
      this.prisma.document.count({ where }),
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

  create(dto: CreateDocumentDto, uploadedById: string) {
    return this.prisma.document.create({
      data: {
        title: dto.title.trim(),
        documentCode: dto.documentCode?.trim(),
        summary: dto.summary?.trim(),
        fileUrl: dto.fileUrl.trim(),
        fileName: dto.fileName.trim(),
        issuingBody: dto.issuingBody?.trim(),
        issuedAt: dto.issuedAt ? new Date(dto.issuedAt) : null,
        categoryId: dto.categoryId,
        uploadedById,
      },
      include: {
        category: { select: { id: true, name: true, slug: true } },
      },
    });
  }

  async update(id: string, dto: UpdateDocumentDto) {
    const existing = await this.prisma.document.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Không tìm thấy văn bản cần cập nhật');
    }

    return this.prisma.document.update({
      where: { id },
      data: {
        ...(dto.title ? { title: dto.title.trim() } : {}),
        ...(dto.documentCode !== undefined ? { documentCode: dto.documentCode } : {}),
        ...(dto.summary !== undefined ? { summary: dto.summary } : {}),
        ...(dto.fileUrl ? { fileUrl: dto.fileUrl.trim() } : {}),
        ...(dto.fileName ? { fileName: dto.fileName.trim() } : {}),
        ...(dto.issuingBody !== undefined ? { issuingBody: dto.issuingBody } : {}),
        ...(dto.issuedAt !== undefined
          ? { issuedAt: dto.issuedAt ? new Date(dto.issuedAt) : null }
          : {}),
        ...(dto.categoryId ? { categoryId: dto.categoryId } : {}),
      },
      include: {
        category: { select: { id: true, name: true, slug: true } },
      },
    });
  }

  async remove(id: string) {
    const existing = await this.prisma.document.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Không tìm thấy văn bản cần xóa');
    }

    await this.prisma.document.delete({ where: { id } });
    return { deleted: true, id };
  }
}
