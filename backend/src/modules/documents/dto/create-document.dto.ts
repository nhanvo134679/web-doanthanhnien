import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsOptional, IsString } from 'class-validator';

export class CreateDocumentDto {
  @ApiProperty({ example: 'Kế hoạch công tác Đoàn năm 2026' })
  @IsString()
  title!: string;

  @ApiPropertyOptional({ example: '01-KH/ĐTN' })
  @IsOptional()
  @IsString()
  documentCode?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  summary?: string;

  @ApiProperty({ example: '/uploads/ke-hoach-2026.pdf' })
  @IsString()
  fileUrl!: string;

  @ApiProperty({ example: 'ke-hoach-2026.pdf' })
  @IsString()
  fileName!: string;

  @ApiPropertyOptional({ example: 'BCH Đoàn Cơ Quan' })
  @IsOptional()
  @IsString()
  issuingBody?: string;

  @ApiPropertyOptional({ example: '2026-01-15' })
  @IsOptional()
  @IsDateString()
  issuedAt?: string;

  @ApiProperty()
  @IsString()
  categoryId!: string;
}
