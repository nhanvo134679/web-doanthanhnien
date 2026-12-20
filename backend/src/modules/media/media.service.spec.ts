import { BadRequestException } from '@nestjs/common';
import { rm } from 'fs/promises';
import { join } from 'path';
import { MediaService } from './media.service';

describe('MediaService', () => {
  const service = new MediaService();

  it('rejects missing file', async () => {
    await expect(service.saveFile(undefined)).rejects.toThrow(BadRequestException);
  });

  it('rejects unsupported file types like html or exe', async () => {
    await expect(
      service.saveFile({
        originalname: 'malicious.html',
        mimetype: 'text/html',
        size: 128,
        buffer: Buffer.from('<script>alert(1)</script>'),
      }),
    ).rejects.toThrow(BadRequestException);
  });

  it('stores valid PDF files with a sanitized name under uploads/', async () => {
    const result = await service.saveFile({
      originalname: 'Ke hoach Doan 2026.pdf',
      mimetype: 'application/pdf',
      size: 256,
      buffer: Buffer.from('%PDF-1.4 test'),
    });

    expect(result.fileUrl).toMatch(/^\/uploads\/\d+-[a-f0-9]+-ke-hoach-doan-2026\.pdf$/);
    expect(result.originalName).toBe('Ke hoach Doan 2026.pdf');

    await rm(join(process.cwd(), 'uploads', result.fileName), { force: true });
  });
});
