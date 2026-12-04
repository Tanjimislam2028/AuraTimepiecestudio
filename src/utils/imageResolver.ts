import heroWatchImg from '../assets/images/hero_luxury_watch_1796360141150.jpg';
import sapphireChronoImg from '../assets/images/watch_sapphire_chrono_1796360141761.jpg';
import apexAutomaticImg from '../assets/images/watch_apex_automatic_1796360141375.jpg';
import minimalistSilverImg from '../assets/images/watch_minimalist_silver_1796360142288.jpg';
import vintageLeatherImg from '../assets/images/watch_vintage_leather_1796360142090.jpg';
import executiveCyanImg from '../assets/images/watch_executive_cyan_1796360143101.jpg';

export const BUNDLED_WATCH_IMAGES = {
  hero: heroWatchImg,
  sapphireChrono: sapphireChronoImg,
  apexAutomatic: apexAutomaticImg,
  minimalistSilver: minimalistSilverImg,
  vintageLeather: vintageLeatherImg,
  executiveCyan: executiveCyanImg,
} as const;

const ID_IMAGE_MAP: Record<string, string> = {
  'ats-watch-01': sapphireChronoImg,
  'ats-watch-02': apexAutomaticImg,
  'ats-watch-03': minimalistSilverImg,
  'ats-watch-04': vintageLeatherImg,
  'ats-watch-05': executiveCyanImg,
  'ats-watch-06': heroWatchImg,
};

export function isSafeImageUrl(url?: string | null): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (/^(javascript|vbscript):/i.test(trimmed)) return false;
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('data:image/') ||
    trimmed.startsWith('blob:')
  );
}

export function resolveProductImage(imagePath?: string | null, productId?: string | null): string {
  const raw = (imagePath || '').trim();

  // Match bundled keys or historical asset filenames cleanly
  if (raw.includes('watch_sapphire_chrono')) return sapphireChronoImg;
  if (raw.includes('watch_apex_automatic')) return apexAutomaticImg;
  if (raw.includes('watch_minimalist_silver')) return minimalistSilverImg;
  if (raw.includes('watch_vintage_leather')) return vintageLeatherImg;
  if (raw.includes('watch_executive_cyan')) return executiveCyanImg;
  if (raw.includes('hero_luxury_watch')) return heroWatchImg;

  // Custom external HTTPS URL uploaded by admin
  if (/^https?:\/\//i.test(raw) || raw.startsWith('data:image/')) {
    return raw;
  }

  // Fallback by product ID
  if (productId && ID_IMAGE_MAP[productId]) {
    return ID_IMAGE_MAP[productId];
  }

  return sapphireChronoImg;
}
