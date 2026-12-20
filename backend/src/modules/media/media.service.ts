import { BadRequestException, Injectable } from '@nestjs/common';
import { randomBytes } from 'crypto';
import { mkdir, writeFile } from 'fs/promises';
import { extname, join } from 'path';
import { toVietnameseSlug } from '../../common/utils/slug.util';

export interface UploadedFilePayload {
  originalname: string;
  mimetype: string;
  size: number;
  buffer: Buffer;
}

export interface StoredMediaResult {
  fileName: string;
  originalName: string;
  fileUrl: string;
  mimetype: string;
  size: number;
}

const ALLOWED_EXTENSIONS = new Set([
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.pdf',
  '.doc',
  '.docx',
]);

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

@Injectable()
export class MediaService {
  private readonly uploadDir = join(process.cwd(), 'uploads');

  /**
   * Validates and stores an uploaded image or document file in the local uploads directory.
   */
  async saveFile(file?: UploadedFilePayload): Promise<StoredMediaResult> {
    if (!file || !file.buffer) {
      throw new BadRequestException('Vui lòng chọn tệp cần tải lên');
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      throw new BadRequestException('Dung lượng tệp vượt quá giới hạn 10MB');
    }

    const decodedOriginalName = Buffer.from(file.originalname, 'latin1').toString('utf8');
    const ext = extname(decodedOriginalName).toLowerCase();

    if (!ALLOWED_EXTENSIONS.has(ext) || !ALLOWED_MIME_TYPES.has(file.mimetype)) {
      throw new BadRequestException(
        'Định dạng tệp không được hỗ trợ (chỉ chấp nhận JPG, PNG, WEBP, PDF, DOC, DOCX)',
      );
    }

    const baseName = decodedOriginalName.slice(0, decodedOriginalName.length - ext.length);
    const safeSlug = toVietnameseSlug(baseName) || 'tep-dinh-kem';
    const uniqueSuffix = `${Date.now()}-${randomBytes(4).toString('hex')}`;
    const storedFileName = `${uniqueSuffix}-${safeSlug}${ext}`;

    await mkdir(this.uploadDir, { recursive: true });
    await writeFile(join(this.uploadDir, storedFileName), file.buffer);

    return {
      fileName: storedFileName,
      originalName: decodedOriginalName,
      fileUrl: `/uploads/${storedFileName}`,
      mimetype: file.mimetype,
      size: file.size,
    };
  }
}
