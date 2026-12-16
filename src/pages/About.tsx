import { about, experiences, profile, skills, stats, testimonials } from '@/data/portfolio';
import { Btn, Rise, Words } from '@/components/site/ui';

const About = () => (
  <>
    <section className="wrap page-head">
      <h1 className="h1"><Words text={about.headline} /></h1>
    </section>

    <section className="wrap" style={{ paddingBottom: 'var(--section)' }}>
      <div className="split">
        <Rise className="copy">
          <p className="label">About me</p>
          {about.paragraphs.map((t) => <p key={t}>{t}</p>)}
        </Rise>
        <Rise delay={0.1}>
          <img src={profile.photo} alt={profile.displayName} />
        </Rise>
      </div>
      <div className="stats">
        {stats.map((s, i) => (
          <Rise key={s.label} delay={i * 0.08} className="stat">
            <b>{s.value}{s.suffix}</b>
            <span className="label">{s.label}</span>
          </Rise>
        ))}
      </div>
    </section>

    <section className="wrap section gray-bg">
      <h2 className="h2"><Words text="Skills & Technologies" /></h2>
      <div className="skills">
        {skills.map((s) => (
          <Btn key={s}>{s.trim()}</Btn>
        ))}
      </div>
    </section>

    <section className="wrap section">
      <h2 className="h2" style={{ marginBottom: '1.5em' }}><Words text="Experience" /></h2>
      {experiences.map((e) => (
        <Rise key={e.title} className="exp">
          <div className="copy" style={{ gap: '0.8em' }}>
            <h3 className="h3">{e.title}</h3>
            <p>{e.company}</p>
            <p className="label">{e.period}</p>
          </div>
          <div>
            <p>{e.description}</p>
            <ul>
              {e.achievements.map((a) => <li key={a}>{a}</li>)}
            </ul>
          </div>
        </Rise>
      ))}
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

export default About;
