import React, { useEffect, useRef, useState } from 'react';
import {
  SceneWebsite,
  SceneMobile,
  SceneSoftware,
  SceneAI,
  SceneVideoImage,
  SceneGraphicDesign,
  SceneAutomation,
  SceneAudio,
} from './HeroServiceScenes';

const SCENES = [
  { id: 'websites', label: 'Websites' },
  { id: 'mobile', label: 'Mobile Apps' },
  { id: 'software', label: 'Custom Software' },
  { id: 'ai', label: 'AI Solutions' },
  { id: 'automation', label: 'Automation' },
  { id: 'graphic-design', label: 'Design' },
  { id: 'video-image', label: 'Video' },
  { id: 'audio', label: 'Audio & Voice' },
] as const;

const SCENE_ACTIVE_MS = 3500;
const BREATHING_MS = 380;

export default function HeroBrandDisplay() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [replayKey, setReplayKey] = useState(0);
  const [breathing, setBreathing] = useState(false);
  const [inView, setInView] = useState(true);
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

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Automatic sequence continues whenever nobody is actively interacting
  useEffect(() => {
    if (reducedMotion || !inView) return;

    const breatheTimer = window.setTimeout(() => {
      setBreathing(true);
    }, SCENE_ACTIVE_MS);

    const nextTimer = window.setTimeout(() => {
      setBreathing(false);
      setActiveIdx((prev) => (prev + 1) % SCENES.length);
    }, SCENE_ACTIVE_MS + BREATHING_MS);

    return () => {
      window.clearTimeout(breatheTimer);
      window.clearTimeout(nextTimer);
    };
  }, [activeIdx, replayKey, reducedMotion, inView]);

  const jumpToScene = (idx: number) => {
    setBreathing(false);
    setActiveIdx(idx);
    setReplayKey((k) => k + 1);
  };

  const handleMouseEnterLabel = (idx: number) => {
    // On desktop hover, jump directly to that service's scene
    if (typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches) {
      if (idx !== activeIdx) {
        jumpToScene(idx);
      }
    }
  };

  const currentId = SCENES[activeIdx].id;
  const isVisible = !breathing;

  return (
    <div
      ref={stageRef}
      className="sig-stage"
      aria-label="Interactive showcase of Ardium services"
    >
      <div className="sig-viewport">
        <div
          key={`${currentId}-${replayKey}`}
          className={`sig-scene-wrap${isVisible ? ' is-visible' : ' is-breathing'}`}
        >
          {currentId === 'websites' && (
            <SceneWebsite active={isVisible} exiting={breathing} reducedMotion={reducedMotion} />
          )}
          {currentId === 'mobile' && (
            <SceneMobile active={isVisible} exiting={breathing} reducedMotion={reducedMotion} />
          )}
          {currentId === 'software' && (
            <SceneSoftware active={isVisible} exiting={breathing} reducedMotion={reducedMotion} />
          )}
          {currentId === 'ai' && (
            <SceneAI active={isVisible} exiting={breathing} reducedMotion={reducedMotion} />
          )}
          {currentId === 'video-image' && (
            <SceneVideoImage active={isVisible} exiting={breathing} reducedMotion={reducedMotion} />
          )}
          {currentId === 'graphic-design' && (
            <SceneGraphicDesign active={isVisible} exiting={breathing} reducedMotion={reducedMotion} />
          )}
          {currentId === 'automation' && (
            <SceneAutomation active={isVisible} exiting={breathing} reducedMotion={reducedMotion} />
          )}
          {currentId === 'audio' && (
            <SceneAudio active={isVisible} exiting={breathing} reducedMotion={reducedMotion} />
          )}
        </div>
      </div>

      {/* Interactive Service Labels: Hover on desktop to jump, click/tap to replay */}
      <div className="sig-interactive-labels" role="tablist" aria-label="Explore Ardium service animations">
        {SCENES.map((scene, idx) => (
          <button
            key={scene.id}
            type="button"
            role="tab"
            aria-selected={idx === activeIdx}
            className={`sig-service-trigger${idx === activeIdx ? ' active' : ''}`}
            onMouseEnter={() => handleMouseEnterLabel(idx)}
            onClick={() => jumpToScene(idx)}
          >
            {scene.label}
          </button>
        ))}
      </div>
    </div>
  );
}
