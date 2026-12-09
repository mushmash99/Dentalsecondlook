import { getCloudflareContext } from "@opennextjs/cloudflare";

interface StoredObject {
  body: ReadableStream;
  httpMetadata?: { contentType?: string };
}

interface FilesBucket {
  put(
    key: string,
    value: ArrayBuffer | Uint8Array | string,
    options?: { httpMetadata?: { contentType?: string } },
  ): Promise<unknown>;
  get(key: string): Promise<StoredObject | null>;
}

declare global {
  interface CloudflareEnv {
    FILES?: FilesBucket;
  }
}

export async function fileBucket() {
  const { env } = await getCloudflareContext({ async: true });
  if (!env.FILES) throw new Error("File storage is not connected.");
  return env.FILES;
}

export async function saveOrderFile(key: string, bytes: ArrayBuffer, contentType: string) {
  const bucket = await fileBucket();
  await bucket.put(key, bytes, { httpMetadata: { contentType: contentType || "application/octet-stream" } });
}

export async function readOrderFile(key: string) {
  const bucket = await fileBucket();
  return bucket.get(key);
}
