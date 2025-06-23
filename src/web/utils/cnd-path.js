const API_ROOT = process.env.NEXT_PUBLIC_API_ROOT || '';
const CDN_URL = process.env.NEXT_PUBLIC_CDN_UPLOAD_URL || '';

export const cdnUrlUpload = (folder = 'images') =>
  API_ROOT.includes('sandbox') ? `${CDN_URL}/${folder}?dev=1` : CDN_URL;
