const IMAGE_PROXY_PATH = '/api/image-proxy';

function isSameOriginUrl(url: string): boolean {
  if (url.startsWith('/')) {
    return true;
  }

  try {
    return new URL(url, window.location.href).origin === window.location.origin;
  } catch {
    return false;
  }
}

export function toCanvasSafeImageUrl(url: string): string {
  if (!url || typeof window === 'undefined') {
    return url;
  }

  if (url.startsWith('data:') || url.startsWith('blob:') || isSameOriginUrl(url)) {
    return url;
  }

  return `${IMAGE_PROXY_PATH}?url=${encodeURIComponent(url)}`;
}

async function loadImage(dataUrl: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('画像の読み込みに失敗しました。'));
    image.src = dataUrl;
  });
}

async function renderToDataUrl(dataUrl: string, width: number, height: number): Promise<string> {
  const image = await loadImage(dataUrl);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('画像処理の準備に失敗しました。');
  ctx.drawImage(image, 0, 0, width, height);
  return canvas.toDataURL('image/png');
}

export async function resizeDataUrlLongSide(dataUrl: string, targetLongSide: number): Promise<string> {
  const image = await loadImage(dataUrl);
  const currentLongSide = Math.max(image.naturalWidth, image.naturalHeight);
  if (currentLongSide === targetLongSide) return dataUrl;

  const ratio = targetLongSide / currentLongSide;
  const width = Math.max(1, Math.round(image.naturalWidth * ratio));
  const height = Math.max(1, Math.round(image.naturalHeight * ratio));
  return renderToDataUrl(dataUrl, width, height);
}
