import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PostStatus } from '@prisma/client';
import { IsBoolean, IsEnum, IsOptional, IsString } from 'class-validator';

export class CreatePostDto {
  @ApiProperty({ example: 'Chiến dịch Thanh niên tình nguyện Hè 2026' })
  @IsString()
  title!: string;

  @ApiProperty({ example: 'Tóm tắt ngắn gọn nội dung hoạt động...' })
  @IsString()
  summary!: string;

  @ApiProperty({ example: 'Nội dung chi tiết bài viết...' })
  @IsString()
  content!: string;

  @ApiProperty()
  @IsString()
  categoryId!: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  thumbnailUrl?: string;

  @ApiPropertyOptional({ enum: PostStatus, default: PostStatus.DRAFT })
  @IsOptional()
  @IsEnum(PostStatus)
  status?: PostStatus;

  @ApiPropertyOptional({ default: false })
  @IsOptional()
  @IsBoolean()
  isFeatured?: boolean;
}
