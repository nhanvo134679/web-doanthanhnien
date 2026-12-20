import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';
import { PaginationQueryDto } from '../../../common/dto/pagination.dto';

export class QueryDocumentDto extends PaginationQueryDto {
  @ApiPropertyOptional({ description: 'Lọc theo slug loại văn bản' })
  @IsOptional()
  @IsString()
  categorySlug?: string;
}
