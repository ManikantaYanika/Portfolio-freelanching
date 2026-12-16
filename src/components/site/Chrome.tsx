import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { profile, socials } from '@/data/portfolio';
import { TLink } from './Transition';
import { Btn, Magnetic } from './ui';

const links = [
  { to: '/work', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export const Header = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.3);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const onDark = pathname === '/' || pathname === '/contact';
  const current = (to: string) => (pathname.startsWith(to) ? 'page' as const : undefined);
  const ease = [0.7, 0, 0.2, 1] as const;

  return (
    <>
      <header className={`header${onDark ? ' on-dark' : ''}`}>
        <Magnetic strength={15}>
          <TLink to="/" className="credit">© {profile.displayName}</TLink>
        </Magnetic>
        <nav aria-label="Main">
          {links.map((l) => (
            <Magnetic key={l.to} strength={20}>
              <TLink to={l.to} className="navlink" aria-current={current(l.to)}>{l.label}</TLink>
            </Magnetic>
          ))}
        </nav>
        <button type="button" className="navlink menu-word" onClick={() => setOpen(true)}>Menu</button>
      </header>

      <button
        type="button"
        className={`burger${scrolled || open ? ' show' : ''}${open ? ' open' : ''}`}
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
      >
        <span /><span />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="drawer-back"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              className="drawer"
              initial={{ x: 'calc(100% + 22vw)' }}
              animate={{ x: 0 }}
              exit={{ x: 'calc(100% + 22vw)' }}
              transition={{ duration: 0.8, ease }}
            >
              <motion.div
                className="curve"
                style={{ originX: 1, color: 'var(--dark)' }}
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                exit={{ scaleX: 1 }}
                transition={{ duration: 0.85, ease }}
              >
                <i />
              </motion.div>
              <div>
                <p className="label">Navigation</p>
                <div className="stripe" style={{ marginTop: '1.5em' }} />
                <nav className="drawer-links" aria-label="Menu">
                  {[{ to: '/', label: 'Home' }, ...links].map((l, i) => (
                    <motion.div
                      key={l.to}
                      initial={{ x: '15vw' }}
                      animate={{ x: 0 }}
                      transition={{ duration: 0.8, delay: i * 0.03, ease }}
                    >
                      <TLink
                        to={l.to}
                        className="drawer-link"
                        aria-current={(l.to === '/' ? pathname === '/' : current(l.to)) ? 'page' : undefined}
                        onClick={() => setOpen(false)}
                      >
                        {l.label}
                      </TLink>
                    </motion.div>
                  ))}
                </nav>
              </div>
              <div>
                <p className="label">Socials</p>
                <div className="drawer-socials">
                  {socials.map((s) => (
                    <a key={s.label} className="navlink" href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
                  ))}
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

const LocalTime = () => {
  const fmt = () =>
    new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }).toUpperCase() + ' IST';
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 10000);
    return () => clearInterval(id);
  }, []);
  return <span>{t}</span>;
};

export const SiteFooter = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const height = useTransform(scrollYProgress, [0, 1], ['10vh', '0vh']);
  const btnX = useTransform(scrollYProgress, [0, 1], [-120, 0]);

  return (
    <footer ref={ref} className="footer dark-bg">
      <motion.div className="curve arc-down" style={{ height }}><i /></motion.div>
      <div className="wrap">
        <h2 className="h1">
          <img src={profile.photo} alt="" />
          Let's work
          <br />
          together
        </h2>
        <div className="footer-line">
          <div className="stripe" />
          <motion.div style={{ x: btnX }}>
            <Btn variant="round" tone="blue" to="/contact">Get in touch</Btn>
          </motion.div>
        </div>
        <div className="pills" style={{ paddingTop: '2.5em' }}>
          <Btn href={`mailto:${profile.email}`}>{profile.email}</Btn>
        </div>
        <div className="footer-bottom">
          <div className="cols">
            <div className="col">
              <span className="label">Version</span>
              <span>{new Date().getFullYear()} © {profile.displayName}. All rights reserved.</span>
            </div>
            <div className="col">
              <span className="label">Local time</span>
              <LocalTime />
            </div>
          </div>
          <div className="col">
            <span className="label">Socials</span>
            <div className="socials">
              {socials.map((s) => (
                <Magnetic key={s.label} strength={20}>
                  <a className="navlink" href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
                </Magnetic>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
