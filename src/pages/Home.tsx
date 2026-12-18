import { useRef } from 'react';
import {
  motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useTransform,
} from 'framer-motion';
import { profile, projects, testimonials } from '@/data/portfolio';
import { useTransitionNav } from '@/components/site/Transition';
import { ProjectRows, ProjectTiles } from '@/components/site/ProjectViews';
import { Btn, Rise, Words } from '@/components/site/ui';

const Marquee = () => {
  const x = useMotionValue(0);
  const dir = useRef(-1);
  const lastY = useRef(0);
  const reduce = useReducedMotion();
  const tx = useTransform(x, (v) => `${v}%`);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const sy = window.scrollY;
    const diff = sy - lastY.current;
    lastY.current = sy;
    if (diff > 0.5) dir.current = -1;
    else if (diff < -0.5) dir.current = 1;
    const boost = 1 + Math.min(Math.abs(diff) * 0.12, 4);
    let next = x.get() + dir.current * (Math.min(delta, 50) / 1000) * (25 / 18) * boost;
    if (next <= -25) next += 25;
    if (next > 0) next -= 25;
    x.set(next);
  });

  return (
    <div className="marquee">
      <h1 className="sr-only">{profile.name}</h1>
      <motion.div className="marquee-track" style={{ x: tx }} aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <span key={i}>{profile.name} —</span>
        ))}
      </motion.div>
    </div>
  );
};

const Home = () => {
  const { ready } = useTransitionNav();
  const { scrollY } = useScroll();
  const photoY = useTransform(scrollY, [0, 1200], [0, 360]);
  const rise = (delay: number) => ({
    initial: { y: '25vh', opacity: 0 },
    animate: ready ? { y: 0, opacity: 1 } : {},
    transition: { duration: 1.5, delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <>
      <section className="hero">
        <motion.div className="hero-photo" style={{ y: photoY }}>
          <motion.img src={profile.photo} alt={profile.displayName} {...rise(0)} />
        </motion.div>
        <motion.div className="hero-tag" {...rise(0.07)}>
          <span className="txt">Located<br />in Bengaluru,<br />India</span>
          <span className="globe" aria-hidden>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
              <circle cx="12" cy="12" r="10" />
              <ellipse cx="12" cy="12" rx="4.5" ry="10" />
              <path d="M2 12h20M3.5 7h17M3.5 17h17" />
            </svg>
          </span>
        </motion.div>
        <motion.div className="hero-role" {...rise(0.14)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
            <path d="M5 5l14 14M19 7v12H7" />
          </svg>
          {profile.role}
        </motion.div>
        <Marquee />
      </section>

      <section className="section wrap">
        <div className="intro">
          <h2 className="h3"><Words text={profile.tagline} /></h2>
          <Rise className="intro-side">
            <p>
              I build end-to-end products — from idea and architecture to deployment — combining modern AI tools,
              automation workflows (n8n), and scalable full-stack systems.
            </p>
            <Btn variant="round" tone="dark" to="/about">About me</Btn>
          </Rise>
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 'var(--section)' }}>
        <p className="label" style={{ marginBottom: '2.5em' }}>Recent work</p>
        <ProjectRows items={projects.slice(0, 4)} variant="home" />
        <ProjectTiles items={projects.slice(0, 4)} className="tiles-only" />
        <div className="center">
          <Btn to="/work">More work<sup className="count">{projects.length}</sup></Btn>
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 'var(--section)' }}>
        <h2 className="h2"><Words text="Testimonials" /></h2>
        <div className="quotes">
          {testimonials.map((t, i) => (
            <Rise key={t.name} delay={i * 0.1} className="quote">
              <p className="h3">"{t.content}"</p>
              <div>
                <p>{t.name}</p>
                <p className="label" style={{ marginTop: '0.5em' }}>{t.role}</p>
              </div>
            </Rise>
          ))}
        </div>
      </section>
    </>
  );
};

export default Home;
