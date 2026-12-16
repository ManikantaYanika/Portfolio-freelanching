import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LayoutGrid, List } from 'lucide-react';
import { categoryOf, projects } from '@/data/portfolio';
import { ProjectRows, ProjectTiles } from '@/components/site/ProjectViews';
import { Btn, Words } from '@/components/site/ui';

const filters = ['All', 'AI', 'Web'] as const;

const Work = () => {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const [view, setView] = useState<'list' | 'grid'>('list');
  const items = filter === 'All' ? projects : projects.filter((p) => categoryOf(p) === filter);

  return (
    <>
      <section className="wrap page-head">
        <h1 className="h1"><Words text="Building real-world products with AI" /></h1>
      </section>
      <section className="wrap" style={{ paddingBottom: 'var(--section)' }}>
        <div className="toolbar">
          <div className="filters">
            {filters.map((f) => (
              <Btn key={f} active={filter === f} onClick={() => setFilter(f)}>
                {f}
                <sup className="count">
                  {f === 'All' ? projects.length : projects.filter((p) => categoryOf(p) === f).length}
                </sup>
              </Btn>
            ))}
          </div>
          <div className="toggles">
            <Btn active={view === 'list'} onClick={() => setView('list')} label="List view">
              <List size={20} strokeWidth={1.5} />
            </Btn>
            <Btn active={view === 'grid'} onClick={() => setView('grid')} label="Grid view">
              <LayoutGrid size={19} strokeWidth={1.5} />
            </Btn>
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={filter + view}
            initial={{ opacity: 0, y: '5em' }}
            animate={{ opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }}
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
          >
            {view === 'list' ? (
              <>
                <ProjectRows items={items} variant="work" />
                <ProjectTiles items={items} className="tiles-only" />
              </>
            ) : (
              <ProjectTiles items={items} />
            )}
          </motion.div>
        </AnimatePresence>
      </section>
    </>
  );
};

export default Work;
