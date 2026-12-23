import React from 'react';
import { Camera } from 'lucide-react';

/**
 * Monochrome editorial portrait slot.
 * Shows an uploaded/configured photo when available, or a clean minimalist monochrome portrait illustration
 * matching the ID card aesthetic — clicking the subtle upload icon lets Puspalata preview her own photo live.
 */
export default function PhotoAvatar({
  photoUrl,
  onUpload,
  className = '',
  showUploadHint = true,
  alt = 'Puspalata Panigrahi portrait',
}) {
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file || !onUpload) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') onUpload(reader.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className={`relative overflow-hidden group ${className}`}>
      {photoUrl ? (
        <img
          src={photoUrl}
          alt={alt}
          className="w-full h-full object-cover object-center grayscale contrast-105"
        />
      ) : (
        /* Clean monochrome minimalist studio portrait illustration */
        <svg
          viewBox="0 0 240 280"
          className="w-full h-full bg-[#f4f4f2]"
          role="img"
          aria-label={alt}
        >
          <defs>
            <linearGradient id="bgTone" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f9f9f7" />
              <stop offset="100%" stopColor="#eaeae6" />
            </linearGradient>
          </defs>
          <rect width="240" height="280" fill="url(#bgTone)" />
          {/* Soft shoulders / black turtleneck */}
          <path
            d="M36 280 C44 218, 76 196, 120 196 C164 196, 196 218, 204 280 Z"
            fill="#141414"
          />
          {/* Turtleneck collar */}
          <path
            d="M96 190 L144 190 L148 216 Q120 226 92 216 Z"
            fill="#1f1f1f"
          />
          {/* Hair back silhouette */}
          <path
            d="M66 130 C60 66, 86 38, 120 38 C154 38, 180 66, 174 130 C172 162, 166 184, 152 204 L88 204 C74 184, 68 162, 66 130 Z"
            fill="#181818"
          />
          {/* Neck */}
          <rect x="103" y="160" width="34" height="36" rx="12" fill="#d4d4d0" />
          {/* Face contour */}
          <ellipse cx="120" cy="122" rx="39" ry="48" fill="#e6e6e2" />
          {/* Subtle cheekbone shading */}
          <path
            d="M84 128 C86 156, 104 169, 120 169 C136 169, 154 156, 156 128 C147 148, 134 158, 120 158 C106 158, 93 148, 84 128 Z"
            fill="#d0d0cb"
            opacity="0.55"
          />
          {/* Parted editorial hair bangs */}
          <path
            d="M80 112 C80 76, 102 60, 120 62 C138 60, 160 76, 160 112 C152 92, 136 82, 120 84 C104 82, 88 92, 80 112 Z"
            fill="#181818"
          />
          <path
            d="M80 112 C83 96, 94 84, 114 78 C98 92, 90 108, 86 132 Z"
            fill="#1c1c1c"
          />
          <path
            d="M160 112 C157 96, 146 84, 126 78 C142 92, 150 108, 154 132 Z"
            fill="#1c1c1c"
          />
          {/* Minimalist eyebrows */}
          <path
            d="M95 109 Q104 105 112 108"
            stroke="#1e1e1e"
            strokeWidth="2.8"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M128 108 Q136 105 145 109"
            stroke="#1e1e1e"
            strokeWidth="2.8"
            fill="none"
            strokeLinecap="round"
          />
          {/* Eyes */}
          <ellipse cx="104" cy="119" rx="4.2" ry="3.2" fill="#181818" />
          <ellipse cx="136" cy="119" rx="4.2" ry="3.2" fill="#181818" />
          <circle cx="105.4" cy="118" r="1.1" fill="#ffffff" />
          <circle cx="137.4" cy="118" r="1.1" fill="#ffffff" />
          {/* Minimal nose line */}
          <path
            d="M120 119 L118 136 Q120 138 123 136"
            stroke="#9a9a94"
            strokeWidth="1.6"
            fill="none"
            strokeLinecap="round"
          />
          {/* Subtle confident smile */}
          <path
            d="M108 147 Q120 154 132 147"
            stroke="#2a2a28"
            strokeWidth="2.2"
            fill="none"
            strokeLinecap="round"
          />
          {/* Tiny editorial corner stamp */}
          <text
            x="12"
            y="268"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9"
            fill="#d4d4d0"
            letterSpacing="1"
          >
            PP · ID
          </text>
        </svg>
      )}

      {showUploadHint && onUpload && (
        <label
          data-cursor="UPLOAD_PHOTO()"
          title="Click to preview your own portrait photo"
          className="absolute bottom-1.5 right-1.5 w-7 h-7 rounded-full bg-black/75 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer hover:bg-[#ec4899]"
        >
          <Camera className="w-3.5 h-3.5" />
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>
      )}
    </div>
  );
}
