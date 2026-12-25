import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { SERVICE_CATEGORIES } from '../data/services';
import {
  SceneWebsites,
  SceneMobileApps,
  SceneCustomSoftware,
  SceneAISolutions,
  SceneAutomation,
  SceneDesignCreative,
  SceneVideoProduction,
  SceneAudioVoice,
} from './AnimatedServiceScenes';

function renderScene(id: string, isPlaying: boolean, playKey: number, reducedMotion: boolean) {
  const props = { isPlaying, playKey, reducedMotion };
  switch (id) {
    case 'websites':
      return <SceneWebsites {...props} />;
    case 'mobile-apps':
      return <SceneMobileApps {...props} />;
    case 'custom-software':
      return <SceneCustomSoftware {...props} />;
    case 'ai-solutions':
      return <SceneAISolutions {...props} />;
    case 'business-automation':
      return <SceneAutomation {...props} />;
    case 'design-creative':
      return <SceneDesignCreative {...props} />;
    case 'video-production':
      return <SceneVideoProduction {...props} />;
    case 'audio-voice':
    default:
      return <SceneAudioVoice {...props} />;
  }
}

interface SceneRowProps {
  service: (typeof SERVICE_CATEGORIES)[number];
  index: number;
  reducedMotion: boolean;
  onVisible: (id: string) => void;
}

function SceneRow({ service, index, reducedMotion, onVisible }: SceneRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [hasPlayed, setHasPlayed] = useState(reducedMotion);
  const [playKey, setPlayKey] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      setHasPlayed(true);
      return;
    }

    const el = rowRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          onVisible(service.id);
          setHasPlayed(true);
        }
      },
      { threshold: 0.28 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [service.id, reducedMotion, onVisible]);

  const handleReplay = () => {
    setHasPlayed(false);
    window.requestAnimationFrame(() => {
      setPlayKey((k) => k + 1);
      setHasPlayed(true);
    });
  };

  return (
    <article
      ref={rowRef}
      id={`scene-${service.id}`}
      className={`scene-row${index % 2 === 1 ? ' reversed' : ''}`}
    >
      <div className="scene-copy-col">
        <span className="eyebrow-mono accent">
          {service.num} // {service.shortTitle}
        </span>
        <h3 className="scene-title">{service.title}</h3>
        <p className="scene-desc">{service.summary}</p>
        <div className="scene-actions">
          <Link
            to="/contact"
            state={{ presetCategory: service.contactCategory }}
            className="btn btn-sm btn-primary"
          >
            Inquire &rarr;
          </Link>
          <Link
            to={`/services/${service.id}`}
            className="editorial-link"
            aria-label={`Explore ${service.title} details`}
          >
            Explore details
          </Link>
        </div>
      </div>

      <div className="scene-stage-col">
        <div className={`anim-stage${hasPlayed ? ' is-playing' : ''}`}>
          <div className="anim-stage-topbar">
            <span className="sv-mono-xs" style={{ color: 'var(--ardium-lavender)' }}>
              {service.num} &middot; INTERACTIVE PREVIEW
            </span>
            {!reducedMotion && (
              <button
                type="button"
                className="anim-replay-btn"
                onClick={handleReplay}
                aria-label={`Replay ${service.title} animation`}
              >
                &#8635; Replay
              </button>
            )}
          </div>

          <div className="anim-stage-inner" key={playKey}>
            {renderScene(service.id, hasPlayed, playKey, reducedMotion)}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ServiceAnimationShowcase() {
  const [activeId, setActiveId] = useState(SERVICE_CATEGORIES[0].id);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const jumpTo = (id: string) => {
    setActiveId(id);
    const target = document.getElementById(`scene-${id}`);
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
    }
  };

  return (
    <section className="showcase-section" id="services">
      <div className="container">
        <div className="section-head-split">
          <div>
            <span className="eyebrow-mono accent">WHAT WE BUILD</span>
            <h2 className="section-heading">
              A glimpse of what we can <span className="serif-italic">create</span>.
            </h2>
          </div>
          <p className="editorial-lead">
            Different ideas. Different technologies. Thoughtfully built solutions.
          </p>
        </div>

        <nav className="showcase-progress-nav" aria-label="Jump to service animation">
          {SERVICE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`showcase-jump-btn${activeId === cat.id ? ' active' : ''}`}
              onClick={() => jumpTo(cat.id)}
            >
              <span>{cat.num}</span>
              {cat.shortTitle}
            </button>
          ))}
        </nav>

        <div className="showcase-scenes-stack">
          {SERVICE_CATEGORIES.map((service, idx) => (
            <SceneRow
              key={service.id}
              service={service}
              index={idx}
              reducedMotion={reducedMotion}
              onVisible={setActiveId}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
