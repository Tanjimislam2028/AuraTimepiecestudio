import heroWatchImg from '../assets/images/hero_luxury_watch_1794224903208.jpg';
import sapphireChronoImg from '../assets/images/watch_sapphire_chrono_1794224903453.jpg';
import apexAutoImg from '../assets/images/watch_apex_automatic_1794224905196.jpg';
import minimalistSilverImg from '../assets/images/watch_minimalist_silver_1794224905120.jpg';
import vintageLeatherImg from '../assets/images/watch_vintage_leather_1794224905053.jpg';
import executiveCyanImg from '../assets/images/watch_executive_cyan_1794224922281.jpg';

const ASSET_IMAGE_MAP: Record<string, string> = {
  'hero_luxury_watch_1794224903208.jpg': heroWatchImg,
  'watch_sapphire_chrono_1794224903453.jpg': sapphireChronoImg,
  'watch_apex_automatic_1794224905196.jpg': apexAutoImg,
  'watch_minimalist_silver_1794224905120.jpg': minimalistSilverImg,
  'watch_vintage_leather_1794224905053.jpg': vintageLeatherImg,
  'watch_executive_cyan_1794224922281.jpg': executiveCyanImg,
};

export const PRESET_WATCH_IMAGES = [
  {
    label: 'Sapphire Chronograph',
    value: '/src/assets/images/watch_sapphire_chrono_1794224903453.jpg',
    preview: sapphireChronoImg,
  },
  {
    label: 'Apex Skeleton Automatic',
    value: '/src/assets/images/watch_apex_automatic_1794224905196.jpg',
    preview: apexAutoImg,
  },
  {
    label: 'Minimalist Silver Royale',
    value: '/src/assets/images/watch_minimalist_silver_1794224905120.jpg',
    preview: minimalistSilverImg,
  },
  {
    label: 'Vintage Leather Edition',
    value: '/src/assets/images/watch_vintage_leather_1794224905053.jpg',
    preview: vintageLeatherImg,
  },
  {
    label: 'Executive Submariner Pro',
    value: '/src/assets/images/watch_executive_cyan_1794224922281.jpg',
    preview: executiveCyanImg,
  },
  {
    label: 'Stealth Chrono Hero',
    value: '/src/assets/images/hero_luxury_watch_1794224903208.jpg',
    preview: heroWatchImg,
  },
];

export const HERO_RESOLVED_IMAGE = heroWatchImg;

export function resolveWatchImage(url?: string | null): string {
  const clean = String(url || '').trim();
  if (!clean) return sapphireChronoImg;

  for (const [filename, bundledUrl] of Object.entries(ASSET_IMAGE_MAP)) {
    if (clean.includes(filename)) {
      return bundledUrl;
    }
  }
  return clean;
}
