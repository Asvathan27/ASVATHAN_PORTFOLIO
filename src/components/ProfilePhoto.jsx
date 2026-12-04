import { useState } from 'react';
import { Camera } from 'lucide-react';
import { resolveAssetUrl } from '../utils/assetUtils';

export default function ProfilePhoto({ src, alt, initials = 'AM', className = '' }) {
  const [imgFailed, setImgFailed] = useState(false);
  const resolvedSrc = resolveAssetUrl(src);

  return (
    <div className={`profile-frame ${className}`.trim()}>
      <div className="profile-frame-inner">
        {!imgFailed && resolvedSrc ? (
          <img
            src={resolvedSrc}
            alt={alt}
            className="profile-img"
            loading="eager"
            onError={() => setImgFailed(true)}
            onLoad={(e) => {
              if (e.currentTarget.naturalWidth === 0) {
                setImgFailed(true);
              }
            }}
          />
        ) : (
          <div className="profile-placeholder" role="img" aria-label={alt}>
            <div className="profile-placeholder-avatar">{initials}</div>
            <div className="profile-placeholder-title">
              <Camera size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              Profile Photo Placeholder
            </div>
            <span className="profile-placeholder-path">public/{src}</span>
          </div>
        )}
      </div>
    </div>
  );
}
