import React, { useState, useRef, useEffect } from 'react';
import { motion, useSpring, AnimatePresence } from 'motion/react';

export interface NavItem {
  label: string;
  id: string;
}

export interface PillBaseProps {
  items?: NavItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  collapsedWidth?: number;
  expandedWidth?: number;
  height?: number;
}

const DEFAULT_NAV_ITEMS: NavItem[] = [
  { label: 'Home', id: 'home' },
  { label: 'Problem', id: 'problem' },
  { label: 'Solution', id: 'solution' },
  { label: 'Contact', id: 'contact' },
];

/**
 * Adaptive Glass Navigation Pill
 * Seamlessly blended with warm editorial surfaces and spring-driven expansion
 */
export const PillBase: React.FC<PillBaseProps> = ({
  items = DEFAULT_NAV_ITEMS,
  activeId,
  onSelect,
  collapsedWidth = 140,
  expandedWidth = 500,
  height = 44,
}) => {
  const [internalActive, setInternalActive] = useState(items[0]?.id ?? 'home');
  const activeSection = activeId ?? internalActive;

  const [expanded, setExpanded] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [hoveredItemId, setHoveredItemId] = useState<string | null>(null);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const pillWidth = useSpring(collapsedWidth, { stiffness: 260, damping: 28, mass: 0.85 });

  useEffect(() => {
    if (hovering) {
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
      setExpanded(true);
      pillWidth.set(expandedWidth);
    } else {
      hoverTimeoutRef.current = setTimeout(() => {
        setExpanded(false);
        setHoveredItemId(null);
        pillWidth.set(collapsedWidth);
      }, 280);
    }

    return () => {
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    };
  }, [hovering, pillWidth, collapsedWidth, expandedWidth]);

  const handleSectionClick = (sectionId: string) => {
    if (activeId === undefined) {
      setInternalActive(sectionId);
    }
    onSelect?.(sectionId);
    setHovering(false);
  };

  const activeItem = items.find((item) => item.id === activeSection) ?? items[0];

  return (
    <motion.nav
      aria-label="Primary navigation"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      style={{
        position: 'relative',
        borderRadius: '9999px',
        width: pillWidth,
        height: `${height}px`,
        background: expanded ? 'rgba(255, 255, 255, 0.78)' : 'rgba(255, 255, 255, 0.52)',
        backdropFilter: 'blur(16px) saturate(160%)',
        WebkitBackdropFilter: 'blur(16px) saturate(160%)',
        border: expanded
          ? '1px solid rgba(89, 80, 252, 0.18)'
          : '1px solid rgba(20, 20, 24, 0.08)',
        boxShadow: expanded
          ? '0 10px 28px rgba(89, 80, 252, 0.08), 0 2px 6px rgba(20, 20, 24, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.9)'
          : '0 4px 14px rgba(20, 20, 24, 0.04), 0 1px 2px rgba(20, 20, 24, 0.03), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
        overflow: 'hidden',
        transition: 'background 260ms ease, border-color 260ms ease, box-shadow 260ms ease',
      }}
    >
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: expanded ? '0 8px' : '0 18px',
          fontFamily: 'var(--font-body, "DM Sans", -apple-system, BlinkMacSystemFont, sans-serif)',
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {!expanded ? (
            <motion.div
              key="collapsed"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '9999px',
                  backgroundColor: 'var(--ardium-purple, #5950FC)',
                  boxShadow: '0 0 0 3px rgba(89, 80, 252, 0.14)',
                  flexShrink: 0,
                }}
              />
              <AnimatePresence mode="wait" initial={false}>
                {activeItem && (
                  <motion.span
                    key={activeItem.id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      fontSize: '14px',
                      fontWeight: 600,
                      color: 'var(--ink-dark, #141418)',
                      letterSpacing: '-0.01em',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {activeItem.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="expanded"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: '100%',
                gap: '2px',
              }}
            >
              {items.map((item) => {
                const isActive = item.id === activeSection;
                const isHovered = item.id === hoveredItemId;
                const showHighlight = isActive || isHovered;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSectionClick(item.id)}
                    onMouseEnter={() => setHoveredItemId(item.id)}
                    onMouseLeave={() => setHoveredItemId(null)}
                    style={{
                      position: 'relative',
                      flex: 1,
                      height: '32px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      fontSize: '13.5px',
                      fontWeight: isActive ? 600 : 500,
                      color: isActive
                        ? 'var(--ardium-purple, #5950FC)'
                        : isHovered
                        ? 'var(--ink-dark, #141418)'
                        : 'var(--ink-secondary, #52525B)',
                      letterSpacing: '-0.01em',
                      background: 'transparent',
                      border: 'none',
                      borderRadius: '9999px',
                      padding: '0 12px',
                      outline: 'none',
                      whiteSpace: 'nowrap',
                      transition: 'color 180ms ease',
                    }}
                  >
                    {showHighlight && (
                      <motion.span
                        layoutId="ardium-nav-pill-bg"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          inset: 0,
                          borderRadius: '9999px',
                          backgroundColor: isActive
                            ? 'rgba(89, 80, 252, 0.1)'
                            : 'rgba(20, 20, 24, 0.045)',
                          zIndex: -1,
                        }}
                      />
                    )}
                    {item.label}
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};
