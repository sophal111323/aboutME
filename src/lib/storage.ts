import crypto from "crypto";
import path from "path";
import { mkdir, writeFile } from "fs/promises";

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/avif": ".avif",
};

function hasValidMagicBytes(buffer: Buffer, mimeType: string): boolean {
  if (buffer.length < 12) return false;

  if (mimeType === "image/jpeg") {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (mimeType === "image/png") {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }
  if (mimeType === "image/webp") {
    return (
      buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
      buffer.subarray(8, 12).toString("ascii") === "WEBP"
    );
  }
  if (mimeType === "image/avif") {
    return buffer.subarray(4, 8).toString("ascii") === "ftyp";
  }

  return false;
}

export async function saveUploadedImage(file: File): Promise<{
  url: string;
  fileName: string;
  size: number;
  mimeType: string;
}> {
  const ext = ALLOWED_TYPES[file.type];
  if (!ext) {
    throw new Error("Unsupported image type. Allowed: JPEG, PNG, WebP, AVIF.");
  }

  if (file.size === 0 || file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error("Image size must be between 1 byte and 5MB.");
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  if (!hasValidMagicBytes(buffer, file.type)) {
    throw new Error("File content does not match the declared image format.");
  }

  const fileName = `${Date.now()}-${crypto.randomUUID()}${ext}`;
  const uploadsDir = path.resolve(process.cwd(), "public", "uploads");
  await mkdir(uploadsDir, { recursive: true });

  const destination = path.resolve(uploadsDir, path.basename(fileName));
  if (!destination.startsWith(`${uploadsDir}${path.sep}`)) {
    throw new Error("Invalid upload destination path.");
  }

  await writeFile(destination, buffer);

  return {
    url: `/uploads/${fileName}`,
    fileName,
    size: file.size,
    mimeType: file.type,
  };
}
