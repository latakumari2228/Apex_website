import { useState } from 'react';
import { VIDEO } from '../config/site.js';
import { VIDEO_FILE, VSL_POSTER } from '../assets/index.js';
import { toEmbedUrl } from '../lib/links.js';

const EMBED = toEmbedUrl(VIDEO.url);
const FILE = VIDEO_FILE || (/\.(mp4|webm|mov)(\?|$)/i.test(VIDEO.url) ? VIDEO.url : '');
const POSTER = VIDEO.poster || VSL_POSTER || undefined;

// The video box inside the browser frame. Shows the play button until clicked, then plays with sound.
export default function VslPlayer({ onMinutes }) {
  const [playing, setPlaying] = useState(false);
  const has = !!(EMBED || FILE);

  return (
    <div className="vsl-cover" style={{ overflow: 'hidden' }}>
      {FILE && !playing && (
        <video
          src={`${FILE}#t=0.5`}
          poster={POSTER}
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          onLoadedMetadata={(e) => onMinutes?.(Math.max(1, Math.round(e.currentTarget.duration / 60)))}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.55 }}
        />
      )}
      {playing && EMBED && (
        <iframe
          src={`${EMBED}${EMBED.includes('?') ? '&' : '?'}autoplay=1`}
          title="Pages That Sell video"
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          allowFullScreen
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
        />
      )}
      {playing && !EMBED && FILE && (
        <video
          src={FILE}
          poster={POSTER}
          autoPlay
          controls
          playsInline
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            background: '#000',
            objectFit: 'contain',
          }}
        />
      )}
      {!playing && (
        <button
          className="play"
          aria-label="Play video"
          data-track="vsl-play"
          onClick={() => setPlaying(true)}
          style={{ position: 'relative', zIndex: 1 }}
        >
          <svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true">
            <path d="M8 5.5v13l11-6.5z" fill="#255DC8" />
          </svg>
        </button>
      )}
      {playing && !has && (
        <p style={{ position: 'relative', color: '#fff', fontWeight: 600, padding: '0 24px', textAlign: 'center' }}>
          The video is coming soon. Book the audit and we'll walk you through it live.
        </p>
      )}
    </div>
  );
}
