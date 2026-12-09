import * as THREE from 'three';
import type { VisualTreatment } from '@/data/portraits';

const textureCache = new Map<string, THREE.Texture>();

/**
 * Probes WebGL2 renderer string once and frees the probe context immediately.
 * Used strictly for rendering cost parameters (DPR, antialiasing, multi-pass transmission),
 * never for removing scene objects or changing layout.
 */
export function detectSoftwareWebGL(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

/**
 * Checks whether WebGL is available at all so we can render a polished fallback if unavailable.
 */
export function isWebGLAvailable(): boolean {
  if (typeof document === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

/**
 * Generates an immediate subtle placeholder texture while the high-res portrait loads,
 * preventing any black or blank frame flash on initial mount.
 */
export function createLoadingPlaceholderTexture(accentHex: string): THREE.CanvasTexture {
  const key = `placeholder:${accentHex}`;
  const cached = textureCache.get(key);
  if (cached) return cached as THREE.CanvasTexture;

  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 88;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 64, 88);
    grad.addColorStop(0, accentHex);
    grad.addColorStop(1, '#dce0e8');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 88);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  textureCache.set(key, texture);
  return texture;
}

/**
 * Loads a portrait photograph safely with crossOrigin="anonymous", applies optional
 * darkroom photographic treatments (silver-edition or warm-plate) on an offscreen canvas,
 * configures sRGB color space + max anisotropy, and caches the resulting texture.
 */
export function loadPortraitTexture(
  url: string,
  treatment: VisualTreatment,
  maxAnisotropy: number
): Promise<THREE.Texture> {
  const cacheKey = `${url}::${treatment}`;
  const existing = textureCache.get(cacheKey);
  if (existing) {
    return Promise.resolve(existing);
  }

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';

    img.onload = () => {
      try {
        // Render to an offscreen canvas sized cleanly for sharp 3D card aspect (3:4)
        const targetW = 768;
        const targetH = 1024;
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');

        if (!ctx) {
          reject(new Error('2D context unavailable'));
          return;
        }

        // Cover-crop cleanly to 3:4 portrait plate
        const srcAspect = img.naturalWidth / Math.max(1, img.naturalHeight);
        const dstAspect = targetW / targetH;
        let sx = 0;
        let sy = 0;
        let sw = img.naturalWidth;
        let sh = img.naturalHeight;

        if (srcAspect > dstAspect) {
          sw = img.naturalHeight * dstAspect;
          sx = (img.naturalWidth - sw) * 0.5;
        } else {
          sh = img.naturalWidth / dstAspect;
          sy = (img.naturalHeight - sh) * 0.25;
        }

        if (treatment === 'silver-edition') {
          ctx.filter = 'grayscale(100%) contrast(1.16) brightness(1.03)';
          // Subtle tighter editorial crop for the darkroom plate
          const inset = 0.06;
          sx += sw * inset;
          sy += sh * (inset * 0.5);
          sw *= 1 - inset * 2;
          sh *= 1 - inset * 2;
        } else if (treatment === 'warm-plate') {
          ctx.filter = 'sepia(14%) contrast(1.06) saturate(0.92) brightness(1.02)';
          const inset = 0.05;
          sx += sw * inset;
          sy += sh * (inset * 0.4);
          sw *= 1 - inset * 2;
          sh *= 1 - inset * 2;
        }

        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, targetW, targetH);

        // Subtle optical gallery vignette for depth inside the glass frame
        ctx.filter = 'none';
        const vignette = ctx.createRadialGradient(
          targetW * 0.5,
          targetH * 0.48,
          targetW * 0.35,
          targetW * 0.5,
          targetH * 0.5,
          targetH * 0.68
        );
        vignette.addColorStop(0, 'rgba(0,0,0,0)');
        vignette.addColorStop(1, 'rgba(10,12,18,0.16)');
        ctx.fillStyle = vignette;
        ctx.fillRect(0, 0, targetW, targetH);

        const texture = new THREE.CanvasTexture(canvas);
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = Math.min(8, Math.max(1, maxAnisotropy));
        texture.minFilter = THREE.LinearMipmapLinearFilter;
        texture.magFilter = THREE.LinearFilter;
        texture.generateMipmaps = true;
        texture.needsUpdate = true;

        textureCache.set(cacheKey, texture);
        resolve(texture);
      } catch (err) {
        reject(err);
      }
    };

    img.onerror = () => {
      reject(new Error(`Failed to load portrait texture: ${url}`));
    };

    img.src = url;
  });
}
