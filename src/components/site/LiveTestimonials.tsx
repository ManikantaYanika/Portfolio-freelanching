import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { testimonials as seed } from '@/data/portfolio';
import { Rise, Words } from './ui';
import { useToast } from '@/hooks/use-toast';

// Testimonials live in their own Supabase project (the anon key is public by design; access is limited by RLS).
const supabase = createClient(
  import.meta.env.VITE_TESTIMONIALS_SUPABASE_URL || 'https://psotamyycllacudzmpvt.supabase.co',
  import.meta.env.VITE_TESTIMONIALS_SUPABASE_KEY || 'sb_publishable_fRtE9bt9j678sKgiTS4uJw_Sm53BrP7',
  { auth: { persistSession: false, autoRefreshToken: false } },
);
const TABLE = 'portfolio_testimonials';

type Item = { id: string; name: string; role: string | null; content: string };

const seedItems: Item[] = seed.map((t, i) => ({ id: `seed-${i}`, name: t.name, role: t.role, content: t.content }));
const LAST_KEY = 'testimonial-last-submit';

const LiveTestimonials = () => {
  const { toast } = useToast();
  const [live, setLive] = useState<Item[]>([]);
  const [form, setForm] = useState({ name: '', role: '', content: '', website: '' });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    let active = true;
    const add = (row: Item) =>
      setLive((prev) => (prev.some((p) => p.id === row.id) ? prev : [row, ...prev]));

    supabase
      .from(TABLE)
      .select('id,name,role,content')
      .order('created_at', { ascending: false })
      .limit(50)
      .then(({ data, error }) => {
        if (active && !error && data) setLive(data as Item[]);
      });

    const channel = supabase
      .channel('testimonials-live')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: TABLE }, (payload) => {
        const r = payload.new as Item & { approved?: boolean };
        if (r.approved !== false) add({ id: r.id, name: r.name, role: r.role, content: r.content });
      })
      .subscribe();

    return () => {
      active = false;
      supabase.removeChannel(channel);
    };
  }, []);

  const change = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.website) return; // honeypot: bots fill hidden fields
    try {
      const last = Number(localStorage.getItem(LAST_KEY) || 0);
      if (Date.now() - last < 60_000) {
        toast({ title: 'Please wait a minute', description: 'You can post again shortly.' });
        return;
      }
    } catch { /* storage unavailable */ }

    setSending(true);
    const { error } = await supabase.from(TABLE).insert({
      name: form.name.trim(),
      role: form.role.trim() || null,
      content: form.content.trim(),
    });
    setSending(false);

    if (error) {
      console.error('Testimonial error:', error);
      toast({ title: 'Could not post testimonial', description: 'Please try again in a bit.', variant: 'destructive' });
      return;
    }
    try { localStorage.setItem(LAST_KEY, String(Date.now())); } catch { /* ignore */ }
    toast({ title: 'Thank you!', description: 'Your testimonial is now live.' });
    setForm({ name: '', role: '', content: '', website: '' });
  };

  const items = [...live, ...seedItems];

  return (
    <section className="wrap" style={{ paddingBottom: 'var(--section)' }}>
      <h2 className="h2"><Words text="Testimonials" /></h2>
      <div className="quotes">
        {items.map((t, i) => (
          <Rise key={t.id} delay={Math.min(i, 3) * 0.1} className="quote">
            <p className="h3">"{t.content}"</p>
            <div>
              <p>{t.name}</p>
              {t.role && <p className="label" style={{ marginTop: '0.5em' }}>{t.role}</p>}
            </div>
          </Rise>
        ))}
      </div>

      <form className="t-form" onSubmit={submit}>
        <p className="label">Worked with me? Share your experience</p>
        <div className="t-row">
          <input name="name" required minLength={2} maxLength={80} placeholder="Your name"
            aria-label="Your name" value={form.name} onChange={change} />
          <input name="role" maxLength={80} placeholder="Role / company (optional)"
            aria-label="Role or company" value={form.role} onChange={change} />
        </div>
        <textarea name="content" required minLength={10} maxLength={500} rows={4}
          placeholder="Write a few words about working together…" aria-label="Your testimonial"
          value={form.content} onChange={change} />
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="t-hp"
          value={form.website} onChange={change} />
        <div className="t-actions">
          <span className="label">{form.content.length}/500</span>
          <button className="btn btn-pill" type="submit" disabled={sending}>{sending ? 'Posting…' : 'Post testimonial'}</button>
        </div>
      </form>
    </section>
  );
};

export default LiveTestimonials;
