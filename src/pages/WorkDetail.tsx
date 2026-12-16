import { Navigate, useParams } from 'react-router-dom';
import { categoryOf, projects } from '@/data/portfolio';
import { Btn, Rise, Words } from '@/components/site/ui';

const WorkDetail = () => {
  const { id } = useParams();
  const index = projects.findIndex((p) => String(p.id) === id);
  if (index < 0) return <Navigate to="/work" replace />;
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <section className="wrap page-head">
        <h1 className="h2"><Words key={p.id} text={p.title} /></h1>
      </section>
      <section className="wrap" style={{ paddingBottom: 'var(--section)' }}>
        <Rise>
          <img className="detail-img" src={p.image} alt={p.title} />
        </Rise>
        <div className="detail-grid" style={{ marginTop: '4em' }}>
          <div>
            <p className="label">{categoryOf(p)} · {p.year}</p>
            <div className="actions">
              <Btn tone="dark" href={p.live}>Live site ↗</Btn>
              {p.github && <Btn href={p.github}>Code ↗</Btn>}
            </div>
          </div>
          <Rise>
            <p>{p.description}</p>
            <div className="tags">
              {p.tags.map((t) => <span key={t}>{t}</span>)}
            </div>
          </Rise>
        </div>
        <div className="center" style={{ marginTop: 'var(--section)', gap: '1em', flexWrap: 'wrap' }}>
          <Btn to="/work">All work</Btn>
          <Btn to={`/work/${next.id}`}>Next: {next.title.split('—')[0].trim()}</Btn>
        </div>
      </section>
    </>
  );
};

export default WorkDetail;
