export const isExternal = (href) => /^(https?:)?\/\//i.test(href || '');

export const isPlaceholder = (href) => !href || href === '#';

export function linkProps(href) {
  if (isPlaceholder(href)) return { href: '#', onClick: (e) => e.preventDefault(), 'aria-disabled': true };
  if (isExternal(href) || /^(mailto|tel|https:\/\/wa\.me)/i.test(href)) {
    return { href, target: '_blank', rel: 'noopener noreferrer' };
  }
  return { href };
}

export function toEmbedUrl(url) {
  if (!url) return '';
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
  if (yt) return `https://www.youtube.com/embed/${yt[1]}?autoplay=1&rel=0&modestbranding=1`;
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1`;
  const loom = url.match(/loom\.com\/(?:share|embed)\/([\w]+)/);
  if (loom) return `https://www.loom.com/embed/${loom[1]}?autoplay=1`;
  return '';
}

export function hasBookingPage(url) {
  try {
    const u = new URL(url);
    return /(^|\.)(calendly|cal)\.com$/i.test(u.hostname) && u.pathname.replace(/\//g, '') !== '';
  } catch {
    return false;
  }
}

export function toCalendarEmbed(url) {
  if (!hasBookingPage(url)) return '';
  if (/calendly\.com/i.test(url)) return `${url}${url.includes('?') ? '&' : '?'}hide_gdpr_banner=1&embed_type=Inline`;
  if (/cal\.com/i.test(url)) return `${url}${url.includes('?') ? '&' : '?'}embed=true`;
  return '';
}
