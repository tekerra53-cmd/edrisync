import { getManagedContent, saveManagedContent } from './managedContent';

export type AnnouncementType = 'text' | 'image' | 'gif';
export type AnnouncementStatus = 'draft' | 'scheduled' | 'published' | 'expired' | 'archived';
export type AnnouncementPlacement = 'top_bar' | 'homepage_section';
export type AnnouncementVisibility = 'all_pages' | 'homepage_only' | 'selected_pages';
export type ImageDisplayMode = 'fit' | 'fill' | 'original';
export type BannerHeightPreset = 'compact' | 'standard' | 'large' | 'custom';

export interface WebsiteBanner {
  id: string;
  title: string;
  description?: string;
  type: AnnouncementType;
  status: AnnouncementStatus;
  placement: AnnouncementPlacement;
  visibility: AnnouncementVisibility;
  targetPages?: string[];
  content: { 
    text?: string; 
    heading?: string; 
    description?: string; 
    mediaUrl?: string; 
    mediaAlt?: string; 
    animationStyle?: 'fade' | 'slide' | 'none';
    imageDisplayMode?: ImageDisplayMode;
    objectPosition?: string;
    customHeight?: number;
  };
  cta?: { enabled: boolean; label?: string; url?: string; openInNewTab?: boolean };
  display: { isDismissible: boolean; showOnDesktop: boolean; showOnTablet: boolean; showOnMobile: boolean; showOnTV: boolean };
  schedule: { startAt: string | null; endAt: string | null; timezone: string };
  createdAt: string;
  updatedAt: string;
  // Legacy editor fields retained temporarily so the existing dashboard remains compatible.
  enabled?: boolean; text?: string; imageUrl?: string; alt?: string; linkUrl?: string; size?: 'compact' | 'regular' | 'large'; animation?: 'none' | 'pulse' | 'scroll' | 'bounce'; backgroundColor?: string; textColor?: string; animateText?: boolean;
}

export const BANNER_DISMISS_COOLDOWN_MS = 10 * 60 * 1000;

export const defaultWebsiteBanner: WebsiteBanner = {
  id: 'website-banner', title: 'Cloud Security Playbook', type: 'text', status: 'published', placement: 'top_bar', visibility: 'all_pages',
  content: { heading: 'Cloud Security Playbook is live', text: 'Grab the free guide', animationStyle: 'none', imageDisplayMode: 'fit', objectPosition: 'center', customHeight: 120 },
  cta: { enabled: false, label: 'Download free', url: '', openInNewTab: false },
  display: { isDismissible: true, showOnDesktop: true, showOnTablet: true, showOnMobile: true, showOnTV: true },
  schedule: { startAt: null, endAt: null, timezone: 'Africa/Lagos' }, createdAt: '', updatedAt: '', enabled: false, text: '', imageUrl: '', alt: '', linkUrl: '', size: 'regular', animation: 'none', backgroundColor: '#000741', textColor: '#ffffff',
};

function getBannerDismissalKey(id: string) {
  return `edrisync-announcement-dismissed:${id}`;
}

export function getBannerDismissalTimestamp(id: string, now = Date.now()): number | null {
  if (typeof window === 'undefined') return null;

  const key = getBannerDismissalKey(id);
  const raw = window.sessionStorage.getItem(key);
  if (!raw) return null;

  try {
    const value = JSON.parse(raw);
    if (typeof value?.dismissedAt !== 'number') {
      window.sessionStorage.removeItem(key);
      return null;
    }

    if (now - value.dismissedAt >= BANNER_DISMISS_COOLDOWN_MS) {
      window.sessionStorage.removeItem(key);
      return null;
    }

    return value.dismissedAt;
  } catch {
    window.sessionStorage.removeItem(key);
    return null;
  }
}

export function isBannerDismissed(id: string, now = Date.now()) {
  return getBannerDismissalTimestamp(id, now) !== null;
}

export function dismissBanner(id: string, now = Date.now()) {
  if (typeof window === 'undefined') return;
  window.sessionStorage.setItem(getBannerDismissalKey(id), JSON.stringify({ dismissedAt: now }));
}

// Converts the original banner settings into the shared announcement contract.
function normalizeBanner(raw: any): WebsiteBanner {
  if (raw?.content && raw?.schedule && raw?.display) return { ...defaultWebsiteBanner, ...raw, content: { ...defaultWebsiteBanner.content, ...raw.content }, cta: { ...defaultWebsiteBanner.cta, ...raw.cta }, display: { ...defaultWebsiteBanner.display, ...raw.display }, schedule: { ...defaultWebsiteBanner.schedule, ...raw.schedule } };
  const now = new Date().toISOString();
  return {
    ...defaultWebsiteBanner,
    id: raw?.id || 'website-banner',
    title: raw?.text || '',
    type: raw?.type === 'image' ? (String(raw?.imageUrl || '').toLowerCase().includes('.gif') ? 'gif' : 'image') : 'text',
    status: raw?.enabled ? 'published' : 'draft',
    placement: raw?.placement === 'below_nav' ? 'top_bar' : 'top_bar',
    content: {
      text: raw?.text || '',
      mediaUrl: raw?.imageUrl || '',
      mediaAlt: raw?.alt || '',
      animationStyle: 'none',
      imageDisplayMode: 'fit',
      objectPosition: 'center',
      customHeight: 120,
    },
    cta: { enabled: Boolean(raw?.linkUrl), label: 'Learn more', url: raw?.linkUrl || '', openInNewTab: false },
    createdAt: now,
    updatedAt: now,
  };
}

export async function getWebsiteBanner() { return normalizeBanner(await getManagedContent<any>('website_banner', defaultWebsiteBanner)); }
export function saveWebsiteBanner(banner: WebsiteBanner) {
  const type = banner.type === 'image' && String(banner.content.mediaUrl || '').toLowerCase().includes('.gif') ? 'gif' : banner.type;
  return saveManagedContent('website_banner', { ...banner, type, updatedAt: new Date().toISOString() });
}

export function isAnnouncementActive(item: WebsiteBanner, path = window.location.pathname) {
  if (item.status !== 'published') return false;
  const now = Date.now();
  if (item.schedule.startAt && new Date(item.schedule.startAt).getTime() > now) return false;
  if (item.schedule.endAt && new Date(item.schedule.endAt).getTime() <= now) return false;
  if (item.visibility === 'homepage_only' && path !== '/') return false;
  if (item.visibility === 'selected_pages' && !item.targetPages?.includes(path)) return false;
  return Boolean(item.content.text || item.content.heading || item.content.mediaUrl);
}
