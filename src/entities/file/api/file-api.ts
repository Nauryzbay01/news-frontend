import { env } from '@/shared/config/env';
import { apiPaths, ApiError, type FileUploadResponse } from '@/shared/api';

export async function uploadFile(file: File | Blob, filename: string, token: string): Promise<FileUploadResponse> {
  const formData = new FormData();
  formData.append('file', file, filename);

  const response = await fetch(new URL(apiPaths.files.upload, env.apiUrl), {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });

  if (!response.ok) {
    const text = await response.text();
    throw new ApiError(response.status, text || response.statusText);
  }

  return response.json() as Promise<FileUploadResponse>;
}

export function getFilePublicUrl(nameOrUrl: string): string {
  if (nameOrUrl.startsWith('http://') || nameOrUrl.startsWith('https://')) return nameOrUrl;
  if (nameOrUrl.startsWith('/api/files/')) return `${env.apiUrl}${nameOrUrl}`;
  return `${env.apiUrl}${apiPaths.files.byName(nameOrUrl)}`;
}