import { useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { categoryOf, type Project } from '@/data/portfolio';
import { TLink } from './Transition';
import { canHover, Rise } from './ui';

const Follower = ({
  x, y, stiffness, children,
}: { x: ReturnType<typeof useMotionValue<number>>; y: ReturnType<typeof useMotionValue<number>>; stiffness: number; children: React.ReactNode }) => {
  const sx = useSpring(x, { stiffness, damping: 28, mass: 0.6 });
  const sy = useSpring(y, { stiffness, damping: 28, mass: 0.6 });
  return (
    <motion.div className="preview" style={{ x: sx, y: sy }}>
      <motion.div
        style={{ x: '-50%', y: '-50%' }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0, transition: { duration: 0.4, ease: [0.36, 0, 0.66, 0] } }}
        transition={{ duration: 0.4, ease: [0.34, 1, 0.64, 1] }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

export const ProjectRows = ({ items, variant }: { items: Project[]; variant: 'home' | 'work' }) => {
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const index = items.findIndex((p) => p.id === active);
  const show = index >= 0;

  return (
    <div
      className="list-only"
      onPointerMove={(e) => {
        x.set(e.clientX);
        y.set(e.clientY);
      }}
      onPointerLeave={() => setActive(null)}
    >
      {variant === 'work' && (
        <div className="rows-head">
          <span className="label">Project</span>
          <span className="label">Stack</span>
          <span className="label">Type</span>
          <span className="label row-end">Year</span>
        </div>
      )}
      <div className={`rows rows-${variant}`}>
        {items.map((p) => (
          <TLink
            key={p.id}
            to={`/work/${p.id}`}
            className="row"
            onPointerEnter={() => canHover() && setActive(p.id)}
          >
            {variant === 'home' ? (
              <>
                <h4>{p.title}</h4>
                <span className="row-small row-end">{categoryOf(p)} · {p.year}</span>
              </>
            ) : (
              <>
                <h4 className="h3">{p.title}</h4>
                <span className="row-small">{p.tags.slice(0, 3).join(', ')}</span>
                <span className="row-small">{categoryOf(p)}</span>
                <span className="row-small row-end">{p.year}</span>
              </>
            )}
          </TLink>
        ))}
      </div>

      {createPortal(
        <AnimatePresence>
          {show && (
            <Follower key="img" x={x} y={y} stiffness={120}>
              <div className="preview-box">
                <div className="preview-strip" style={{ transform: `translateY(${-index * 100}%)` }}>
                  {items.map((p) => (
                    <div key={p.id}><img src={p.image} alt="" /></div>
                  ))}
                </div>
              </div>
            </Follower>
          )}
          {show && (
            <Follower key="ball" x={x} y={y} stiffness={220}>
              <div className="preview-ball" />
            </Follower>
          )}
          {show && (
            <Follower key="label" x={x} y={y} stiffness={260}>
              <span className="preview-label">View</span>
            </Follower>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </div>
  );
};

export const ProjectTiles = ({ items, className = '' }: { items: Project[]; className?: string }) => (
  <div className={`tiles ${className}`}>
    {items.map((p, i) => (
      <Rise key={p.id} delay={(i % 2) * 0.08}>
        <TLink to={`/work/${p.id}`} className="tile">
          <div className="tile-img"><img src={p.image} alt={p.title} loading="lazy" /></div>
          <h4>{p.title}</h4>
          <div className="tile-meta">
            <span>{categoryOf(p)}</span>
            <span>{p.year}</span>
          </div>
        </TLink>
      </Rise>
    ))}
  </div>
);
