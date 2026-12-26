import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { getEnv } from '@/lib/env';
import {
  PayloadTooLargeError,
  UnsupportedMediaTypeError,
  ValidationError,
} from '@/lib/errors';
import { logger } from '@/lib/logger';

const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
const ALLOWED_FORMATS = new Set(['jpeg', 'png', 'webp', 'gif', 'avif']);
const SAFE_FILENAME_REGEX = /^[0-9a-f-]{36}\.webp$/;

/**
 * Validates, resizes (`<= 800px`), strips EXIF metadata, encodes to WebP, and stores in `UPLOADS_DIR`.
 */
export async function processAndStoreImage(buffer: Buffer): Promise<string> {
  if (buffer.byteLength === 0) {
    throw new UnsupportedMediaTypeError('Empty file payload');
  }

  if (buffer.byteLength > MAX_IMAGE_BYTES) {
    throw new PayloadTooLargeError('Image exceeds maximum 10MB limit');
  }

  let metadata: sharp.Metadata;
  try {
    metadata = await sharp(buffer).metadata();
  } catch {
    throw new UnsupportedMediaTypeError('File is not a valid image');
  }

  if (!metadata.format || !ALLOWED_FORMATS.has(metadata.format)) {
    throw new UnsupportedMediaTypeError('Unsupported image format');
  }

  const uploadsDir = path.resolve(getEnv().UPLOADS_DIR);
  fs.mkdirSync(uploadsDir, { recursive: true });

  const filename = `${crypto.randomUUID()}.webp`;
  const targetPath = path.join(uploadsDir, filename);

  await sharp(buffer)
    .rotate()
    .resize({ width: 800, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(targetPath);

  logger.info('image-service', 'Stored processed WebP image', { filename });
  return filename;
}

/**
 * Validates a UUID `.webp` filename and returns its absolute path inside `UPLOADS_DIR`.
 */
export function resolveSafeUploadPath(filename: string): string {
  if (!SAFE_FILENAME_REGEX.test(filename)) {
    throw new ValidationError('Invalid image filename');
  }

  const uploadsDir = path.resolve(getEnv().UPLOADS_DIR);
  return path.join(uploadsDir, filename);
}

/**
 * Safely deletes a stored WebP image if it exists.
 */
export function deleteStoredImage(filename: string | null | undefined): void {
  if (!filename || !SAFE_FILENAME_REGEX.test(filename)) {
    return;
  }

  const targetPath = resolveSafeUploadPath(filename);
  if (fs.existsSync(targetPath)) {
    fs.unlinkSync(targetPath);
    logger.info('image-service', 'Deleted stored WebP image', { filename });
  }
}
