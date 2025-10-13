import { useState } from 'react';

export type CloudinaryAsset = {
  api_key: string;
  asset_folder: string;
  asset_id: string;
  bytes: number;
  created_at: string; // ISO date string
  display_name: string;
  etag: string;
  format: string;
  height: number;
  original_filename: string;
  placeholder: boolean;
  public_id: string;
  resource_type: 'image' | 'video' | 'raw'; // Cloudinary supports these
  secure_url: string;
  signature: string;
  tags: string[];
  type: string;
  url: string;
  version: number;
  version_id: string;
  width: number;
  // Add optional delete token returned when `return_delete_token=1` is used
  delete_token?: string;
  // Cloudinary error shape when failing
  error?: { message?: string };
};

// Read configuration from .env.local (Expo uses EXPO_PUBLIC_* for runtime env)
const CLOUDINARY_CLOUD_NAME =
  process.env.EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME || process.env.CLOUDINARY_CLOUD_NAME;
const CLOUDINARY_UPLOAD_PRESET =
  process.env.EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET || process.env.CLOUDINARY_UPLOAD_PRESET; // for unsigned uploads

// Prefer image/upload for image flows (more reliable than auto/upload)
const CLOUDINARY_UPLOAD_URL = CLOUDINARY_CLOUD_NAME
  ? `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`
  : undefined;

// Accept RN file objects and Web File/Blob
export type RNFile = { uri: string; name?: string; type?: string };
export type UploadInput = RNFile | Blob | File;

function isRNFile(f: UploadInput): f is RNFile {
  return typeof (f as any)?.uri === 'string';
}

function buildFormData(file: UploadInput, fields: Record<string, string>) {
  const formData = new FormData();
  if (isRNFile(file)) {
    const { uri, name, type } = file;
    formData.append(
      'file',
      // Cast for React Native FormData
      { uri, name: name ?? 'upload.jpg', type: type ?? 'application/octet-stream' } as any
    );
  } else {
    formData.append('file', file as any);
  }
  Object.entries(fields).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') formData.append(k, v);
  });
  return formData;
}

export function useCloudinaryUpload() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [url, setUrl] = useState<string | null>(null);
  const [deleted, setDeleted] = useState(false);
  const [publicId, setPublicId] = useState<string | null>(null);
  // Store client-side delete token from unsigned upload
  const [deleteToken, setDeleteToken] = useState<string | null>(null);

  async function uploadImage(
    file: UploadInput,
    options?: { folder?: string; tags?: string[]; allowDeleteToken?: boolean }
  ) {
    setLoading(true);
    setError(null);
    setUrl(null);
    setPublicId(null);
    setDeleteToken(null);

    try {
      if (!CLOUDINARY_UPLOAD_URL) {
        throw new Error('Missing EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME');
      }

      if (!CLOUDINARY_UPLOAD_PRESET) {
        throw new Error('Missing EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET for unsigned upload');
      }

      const folder = options?.folder;
      const tags = options?.tags?.join(',');
      const wantDeleteToken = options?.allowDeleteToken !== false; // default true

      // Build base fields
      const baseFields: Record<string, string> = {
        upload_preset: CLOUDINARY_UPLOAD_PRESET,
        folder: folder ?? '',
        tags: tags ?? '',
      };

      // First attempt: include return_delete_token if allowed by account/preset
      const fieldsWithToken = wantDeleteToken
        ? { ...baseFields, return_delete_token: '1' }
        : baseFields;

      // Helper to do the POST
      const doPost = async (fields: Record<string, string>) => {
        const formData = buildFormData(file, fields);
        const res = await fetch(CLOUDINARY_UPLOAD_URL!, { method: 'POST', body: formData });
        return res;
      };

      let res = await doPost(fieldsWithToken);

      // If the delete token param is not allowed, retry without it once
      if (!res.ok) {
        let msg = '';
        try {
          const j = (await res.json()) as CloudinaryAsset;
          msg = j?.error?.message || JSON.stringify(j);
        } catch (_) {
          msg = await res.text();
        }

        const tokenNotAllowed = /Return delete token parameter is not allowed/i.test(msg);
        if (tokenNotAllowed && wantDeleteToken) {
          // Retry without delete token
          res = await doPost(baseFields);
          if (!res.ok) {
            let msg2 = '';
            try {
              const j2 = (await res.json()) as CloudinaryAsset;
              msg2 = j2?.error?.message || JSON.stringify(j2);
            } catch (_) {
              msg2 = await res.text();
            }
            throw new Error(msg2 || `Cloudinary upload failed (HTTP ${res.status})`);
          }
        } else {
          throw new Error(msg || `Cloudinary upload failed (HTTP ${res.status})`);
        }
      }

      const data: CloudinaryAsset = await res.json();
      setUrl(data.secure_url);
      setPublicId(data.public_id);
      setDeleteToken((data as any)?.delete_token ?? null);
    } catch (err: any) {
      console.log(err); // for debugging
      setError(err?.message ?? 'An error occurred');
    } finally {
      setLoading(false);
    }
  }

  async function deleteImage(id: string): Promise<boolean> {
    setError(null);
    setDeleted(false);

    if (!id) {
      setError('No image to delete');
      return false;
    }

    if (!CLOUDINARY_CLOUD_NAME) {
      setError('Missing EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME');
      return false;
    }

    if (!deleteToken) {
      setError(
        'Delete token not available. Enable it in your Cloudinary unsigned preset or delete from server.'
      );
      return false;
    }

    try {
      const DELETE_BY_TOKEN_URL = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/delete_by_token`;
      const form = new FormData();
      form.append('token', deleteToken);

      const res = await fetch(DELETE_BY_TOKEN_URL, {
        method: 'POST',
        body: form,
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        console.log('Delete error data', data);
        throw new Error((data as any)?.message || `HTTP ${res.status}`);
      }

      // Success
      setUrl(null);
      setPublicId(null);
      setDeleteToken(null);
      setDeleted(true);
      return true;
    } catch (err: any) {
      console.log(err); // for debugging delete issues
      setError(err?.message ?? 'An error occurred');
      return false;
    }
  }

  return {
    uploadImage,
    deleteImage,
    loading,
    error,
    url,
    deleted,
    publicId,
    // Expose delete token for debugging if needed
    deleteToken,
  };
}
