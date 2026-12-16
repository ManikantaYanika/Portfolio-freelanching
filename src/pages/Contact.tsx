import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { profile, socials } from '@/data/portfolio';
import { Btn, Rise, Words } from '@/components/site/ui';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const { error } = await supabase.functions.invoke('send-contact-email', {
        body: formData,
      });
      if (error) throw error;
      toast({
        title: 'Message sent!',
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error sending message:', error);
      toast({
        title: 'Failed to send message',
        description:
          (error as Error).message || 'Please try again later or email me directly.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const change = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  return (
    <section className="contact dark-bg wrap">
      <div className="page-head">
        <img className="contact-avatar" src={profile.photo} alt="" />
        <h1 className="h1"><Words text="Let's Work Together" /></h1>
        <p style={{ marginTop: '1.5em', opacity: 0.7 }}>
          Have a project in mind? Reach out and let's create something amazing.
        </p>
      </div>
      <div className="contact-grid">
        <Rise>
          <form onSubmit={handleSubmit}>
            <div className="field">
              <span className="num">01</span>
              <div>
                <label htmlFor="contact-name">Your Name</label>
                <input id="contact-name" name="name" type="text" autoComplete="name" required maxLength={100}
                  placeholder="John Doe" value={formData.name} onChange={change} />
              </div>
            </div>
            <div className="field">
              <span className="num">02</span>
              <div>
                <label htmlFor="contact-email">Your Email</label>
                <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254}
                  placeholder="john@doe.com" value={formData.email} onChange={change} />
              </div>
            </div>
            <div className="field">
              <span className="num">03</span>
              <div>
                <label htmlFor="contact-message">Your Message</label>
                <textarea id="contact-message" name="message" rows={6} required maxLength={5000}
                  placeholder="Hello Manikanta, can you help me with ..." value={formData.message} onChange={change} />
              </div>
            </div>
            <div className="submit-row">
              <Btn variant="round" tone="blue" type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Send it!'}
              </Btn>
            </div>
          </form>
        </Rise>
        <Rise delay={0.1} className="contact-side">
          <div>
            <p className="label">Or email me directly at</p>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
          <div>
            <p className="label">Socials</p>
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
            ))}
          </div>
        </Rise>
      </div>
    </section>
  );
};

export default Contact;
