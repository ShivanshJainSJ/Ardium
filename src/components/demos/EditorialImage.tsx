import React, { useState } from 'react';
import { motion } from 'motion/react';

interface EditorialImageProps {
  src: string;
  alt: string;
  fallbackGradient: string;
  style?: React.CSSProperties;
  aspectRatio?: string;
  scaleIn?: boolean;
}

export default function EditorialImage({
  src,
  alt,
  fallbackGradient,
  style,
  aspectRatio,
  scaleIn = true,
}: EditorialImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  return (
    <div
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: fallbackGradient,
        aspectRatio,
        ...style,
      }}
    >
      {/* Subtle Shimmer Skeleton while loading */}
      {!loaded && !errored && (
        <motion.div
          aria-hidden="true"
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.18) 50%, transparent 100%)',
            zIndex: 1,
          }}
        />
      )}

      {!errored && (
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          initial={scaleIn ? { scale: 1.06, opacity: 0 } : { opacity: 0 }}
          animate={{ scale: 1, opacity: loaded ? 1 : 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
      )}
    </div>
  );
}
