import {
  createContext, useCallback, useContext, useEffect, useRef, useState,
  type AnchorHTMLAttributes, type ReactNode,
} from 'react';
import { animate, motion, useMotionValue, useTransform } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { projects } from '@/data/portfolio';
import { scrollToY, setScrollLocked } from './smoothScroll';

const greetings = ['Hello', 'నమస్కారం', 'नमस्ते', 'Bonjour', 'Ciao', 'Olá', 'こんにちは', 'Hallå', 'Hallo'];

const nameFor = (path: string) => {
  if (path === '/') return 'Home';
  if (path === '/work') return 'Work';
  if (path === '/about') return 'About';
  if (path === '/contact') return 'Contact';
  const m = path.match(/^\/work\/(\d+)$/);
  const p = m && projects.find((x) => x.id === Number(m[1]));
  return p ? p.title.split('—')[0].trim() : 'Manikanta';
};

type Ctx = { go: (to: string) => void; ready: boolean; visit: number };
const TransitionCtx = createContext<Ctx>({ go: () => {}, ready: true, visit: 0 });
export const useTransitionNav = () => useContext(TransitionCtx);

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const TransitionProvider = ({ children }: { children: ReactNode }) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [word, setWord] = useState(() => (pathname === '/' ? greetings[0] : nameFor(pathname)));
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);
  const [visit, setVisit] = useState(0);
  const busy = useRef(false);

  // y is in % of the curtain's own height; curves are scaled 1 -> 0 to flatten.
  const y = useMotionValue(0);
  const topCurve = useMotionValue(0);
  const bottomCurve = useMotionValue(1);
  const yStr = useTransform(y, (v) => `${v}%`);
  const wordOpacity = useMotionValue(1);

  const reveal = useCallback(async () => {
    setReady(true);
    setVisit((v) => v + 1);
    animate(wordOpacity, 0, { duration: 0.3 });
    animate(bottomCurve, 0, { duration: 0.95, ease: [0.76, 0, 0.24, 1] });
    await animate(y, -115, { duration: 0.85, ease: [0.76, 0, 0.24, 1] });
    setVisible(false);
    setScrollLocked(false);
    busy.current = false;
  }, [y, bottomCurve, wordOpacity]);

  useEffect(() => {
    let cancelled = false;
    busy.current = true;
    setScrollLocked(true);
    (async () => {
      if (pathname === '/' && !reduced()) {
        await wait(750);
        for (const g of greetings.slice(1)) {
          if (cancelled) return;
          setWord(g);
          await wait(190);
        }
        await wait(250);
      } else {
        await wait(reduced() ? 50 : 450);
      }
      if (!cancelled) reveal();
    })();
    return () => {
      cancelled = true;
    };
    // first load only
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const go = useCallback(
    async (to: string) => {
      if (busy.current) return;
      if (to === window.location.pathname) {
        scrollToY(0);
        return;
      }
      if (reduced()) {
        navigate(to);
        window.scrollTo(0, 0);
        return;
      }
      busy.current = true;
      setScrollLocked(true);
      setWord(nameFor(to));
      setVisible(true);
      y.set(115);
      topCurve.set(1);
      bottomCurve.set(1);
      wordOpacity.set(0);
      animate(topCurve, 0, { duration: 0.55, ease: [0.64, 0, 0.78, 0] });
      animate(wordOpacity, 1, { duration: 0.35, delay: 0.3 });
      await animate(y, 0, { duration: 0.55, ease: [0.64, 0, 0.78, 0] });
      navigate(to);
      window.scrollTo(0, 0);
      await wait(520);
      reveal();
    },
    [navigate, reveal, y, topCurve, bottomCurve, wordOpacity],
  );

  return (
    <TransitionCtx.Provider value={{ go, ready, visit }}>
      {children}
      <motion.div
        className="curtain"
        style={{ y: yStr, visibility: visible ? 'visible' : 'hidden' }}
        aria-hidden
      >
        <motion.div className="curve arc-up top" style={{ scaleY: topCurve, originY: 1 }}><i /></motion.div>
        <motion.div className="curtain-word" style={{ opacity: wordOpacity }}>{word}</motion.div>
        <motion.div className="curve arc-down bottom" style={{ scaleY: bottomCurve, originY: 0 }}><i /></motion.div>
      </motion.div>
    </TransitionCtx.Provider>
  );
};

type TLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { to: string };

export const TLink = ({ to, onClick, ...rest }: TLinkProps) => {
  const { go } = useTransitionNav();
  return (
    <a
      {...rest}
      href={to}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        go(to);
      }}
    />
  );
};
