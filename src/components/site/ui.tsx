import { useRef, useState, type ReactNode } from 'react';
import { motion, useAnimate, useMotionValue, useSpring } from 'framer-motion';
import { TLink } from './Transition';

export const canHover = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 541px)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const Magnetic = ({ children, strength = 25 }: { children: ReactNode; strength?: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 150, damping: 12, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 150, damping: 12, mass: 0.6 });

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy, display: 'inline-flex' }}
      onPointerMove={(e) => {
        if (!ref.current || !canHover()) return;
        const r = ref.current.getBoundingClientRect();
        x.set(((e.clientX - r.left) / r.width - 0.5) * strength);
        y.set(((e.clientY - r.top) / r.height - 0.5) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
};

type BtnProps = {
  children: ReactNode;
  variant?: 'pill' | 'round';
  tone?: '' | 'blue' | 'dark';
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  active?: boolean;
  label?: string;
};

export const Btn = ({
  children, variant = 'pill', tone = '', to, href, onClick, type = 'button', disabled, active, label,
}: BtnProps) => {
  const [scope, animate] = useAnimate<HTMLSpanElement>();
  const ease = [0.65, 0, 0.35, 1] as const;
  const [hot, setHot] = useState(false);
  // Works for mouse, touch and pen: on phones the fill plays while the finger is down.
  const enter = () => {
    if (!scope.current) return;
    setHot(true);
    animate(scope.current, { y: ['76%', '0%'] }, { duration: 0.5, ease });
  };
  const leave = () => {
    if (!scope.current) return;
    setHot(false);
    animate(scope.current, { y: '-110%' }, { duration: 0.5, ease });
  };

  const cls = ['btn', `btn-${variant}`, tone && `btn-${tone}`, active && 'is-active', hot && 'is-hot']
    .filter(Boolean)
    .join(' ');
  const inner = (
    <>
      <motion.span ref={scope} className="btn-fill" initial={{ y: '110%' }} aria-hidden />
      {children}
    </>
  );
  const common = { className: cls, onPointerEnter: enter, onPointerLeave: leave, onPointerCancel: leave, 'aria-label': label };

  return (
    <Magnetic strength={variant === 'round' ? 70 : 22}>
      {to ? (
        <TLink to={to} {...common}>{inner}</TLink>
      ) : href ? (
        <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" {...common}>
          {inner}
        </a>
      ) : (
        <button type={type} onClick={onClick} disabled={disabled} aria-pressed={active} {...common}>
          {inner}
        </button>
      )}
    </Magnetic>
  );
};

/** Word-by-word rise, used for big headings. */
export const Words = ({ text }: { text: string }) => (
  <motion.span
    initial="hide"
    whileInView="show"
    viewport={{ once: true, amount: 0.2 }}
    transition={{ staggerChildren: 0.02 }}
    style={{ display: 'block' }}
  >
    {text.split(' ').map((w, i) => (
      <span key={i}>
        <span className="reveal">
          <motion.span
            variants={{ hide: { y: '110%' }, show: { y: 0 } }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            {w}
          </motion.span>
        </span>{' '}
      </span>
    ))}
  </motion.span>
);

export const Rise = ({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.05 }}
    transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>
);
