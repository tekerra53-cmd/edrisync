import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { BANNER_DISMISS_COOLDOWN_MS, dismissBanner, getBannerDismissalTimestamp, isBannerDismissed, WebsiteBanner as Announcement, isAnnouncementActive } from '../services/websiteBanner';

function safeHref(value?: string) {
  const candidate = (value || '').trim();
  if (!candidate) return '';

  if (/^(\/|\?|#)/.test(candidate) || /^(mailto|tel):/i.test(candidate)) {
    return candidate;
  }

  const isBareDomain = /^(?:www\.)?(?:[\w-]+\.)+[a-z]{2,}(?::\d+)?(?:[/?#][^\s]*)?$/i.test(candidate);
  const normalizedCandidate = /^[a-z][a-z\d+.-]*:/i.test(candidate)
    ? candidate
    : isBareDomain
      ? `https://${candidate}`
      : `/${candidate}`;

  try {
    const url = new URL(normalizedCandidate, window.location.origin);
    return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
  } catch {
    return '';
  }
}

export default function WebsiteBanner({
  banner,
  onVisibilityChange,
}: {
  banner: Announcement;
  onVisibilityChange?: (visible: boolean, height?: number) => void;
}) {
  const [dismissed, setDismissed] = useState(false);
  const [deviceAllowed, setDeviceAllowed] = useState(true);
  const [mounted, setMounted] = useState(false);
  const active = isAnnouncementActive(banner);

  useEffect(() => {
    setMounted(true);
    setDismissed(isBannerDismissed(banner.id));
  }, [banner.id]);

  useEffect(() => {
    if (!dismissed) return;

    const dismissedAt = getBannerDismissalTimestamp(banner.id);
    if (dismissedAt === null) {
      setDismissed(false);
      return;
    }

    const remaining = BANNER_DISMISS_COOLDOWN_MS - (Date.now() - dismissedAt);
    if (remaining <= 0) {
      setDismissed(false);
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setDismissed(false);
    }, remaining);

    return () => window.clearTimeout(timeoutId);
  }, [banner.id, dismissed]);

  useEffect(() => {
    const check = () => {
      const width = window.innerWidth;
      setDeviceAllowed(
        width < 768
          ? banner.display.showOnMobile
          : width < 1024
            ? banner.display.showOnTablet
            : width >= 1920
              ? banner.display.showOnTV
              : banner.display.showOnDesktop
      );
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, [banner.display]);

  const visible = active && !dismissed && deviceAllowed;
  useEffect(() => {
    // The floating card is a fixed overlay and must never affect page layout.
    // Keep the callback for compatibility with existing callers.
    onVisibilityChange?.(visible, 0);
  }, [visible, onVisibilityChange]);

  if (!visible || !mounted) return null;

  const href = banner.cta?.enabled ? safeHref(banner.cta.url) : '';
  const media = banner.type === 'image' || banner.type === 'gif';
  // The public banner is a compact floating card (overflow hidden). Full-viewport
  // scroll animation moves text outside the card, so keep motion contained.
  const heading = banner.content.heading || banner.title;
  const body = banner.content.text || banner.content.description || banner.description;
  const hasText = Boolean(heading || body);

  return (
    <aside
      className="website-floating-card animate-slide-up"
      aria-label="Website announcement"
      role="region"
    >
      <div className="floating-card-content">
        {media && banner.content.mediaUrl && (
          <div className="floating-card-media">
            <img
              src={banner.content.mediaUrl}
              alt={banner.content.mediaAlt || heading || 'Website announcement'}
              className={`floating-card-image ${banner.content.imageDisplayMode || 'fit'}`}
              style={{
                objectPosition: banner.content.objectPosition || 'center',
              }}
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
        )}

        {(!media || hasText) && hasText && (
          <div className="floating-card-text">
            <div>
              {heading && <p className="floating-card-heading">{heading}</p>}
              {body && <p className="floating-card-body">{body}</p>}
            </div>
          </div>
        )}

        {href && (
          <a
            href={href}
            target={banner.cta?.openInNewTab ? '_blank' : undefined}
            rel={banner.cta?.openInNewTab ? 'noreferrer' : undefined}
            className="floating-card-cta"
          >
            {banner.cta?.label || 'Learn more'}
          </a>
        )}

        {banner.display.isDismissible && (
          <button
            type="button"
            onClick={() => {
              dismissBanner(banner.id);
              setDismissed(true);
            }}
            aria-label="Dismiss announcement"
            className="floating-card-close"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </aside>
  );
}