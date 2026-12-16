import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { contact, site, activeSocials } from '../content';
import { buildMailto, emailjsConfig, validateContact } from '../lib/contact';
import SectionHead from './SectionHead';
import Magnetic from './ui/Magnetic';
import Roll from './ui/Roll';
import { Arrow, BrandIcon } from './ui/Icon';

const EMPTY = { name: '', email: '', message: '' };
const config = emailjsConfig(import.meta.env);

function Field({ label, name, type = 'text', value, error, onChange, multiline = false }) {
  const Input = multiline ? 'textarea' : 'input';
  const errId = `${name}-error`;
  return (
    <label className="group block">
      <span className="eyebrow text-dim">{label}</span>
      <Input
        name={name}
        type={multiline ? undefined : type}
        rows={multiline ? 5 : undefined}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errId : undefined}
        autoComplete={name === 'message' ? 'off' : name}
        className="mt-2 block w-full resize-none border-b border-ink/20 bg-transparent pb-3 text-[1.35rem] font-medium tracking-[-0.01em] outline-none transition-colors duration-300 placeholder:text-ink/25 focus:border-accent md:text-[1.6rem]"
      />
      {error && (
        <span id={errId} className="mt-2 block text-sm text-accent">
          {error}
        </span>
      )}
    </label>
  );
}

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error | mailto

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((x) => ({ ...x, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validateContact(form);
    setErrors(found);
    if (Object.keys(found).length) return;

    if (!config) {
      // No EmailJS keys: hand the message to the visitor's email app.
      window.location.href = buildMailto(site.email, form);
      setStatus('mailto');
      return;
    }

    setStatus('sending');
    try {
      await emailjs.send(
        config.serviceId,
        config.templateId,
        {
          from_name: form.name,
          to_name: site.firstName,
          from_email: form.email,
          to_email: site.email,
          message: form.message,
        },
        config.publicKey
      );
      setStatus('sent');
      setForm(EMPTY);
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  const message = {
    sent: contact.success,
    error: contact.error,
    mailto: `Your email app should open with the message ready. If it didn't, write to ${site.email}.`,
  }[status];

  return (
    <section id="contact" className="section-pad relative bg-paper">
      <div className="wrap">
        <SectionHead index={6} eyebrow={contact.eyebrow} title={contact.heading}>
          <p className="mt-6 max-w-xl text-lg text-ink/70">{contact.intro}</p>
        </SectionHead>

        <div className="mt-16 grid gap-16 md:mt-24 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="eyebrow mb-3 text-dim">Email</p>
            <a href={`mailto:${site.email}`} className="text-lg font-semibold underline decoration-ink/20 underline-offset-4 transition-colors hover:decoration-accent">
              {site.email}
            </a>
            <p className="eyebrow mb-3 mt-10 text-dim">Elsewhere</p>
            <ul className="flex flex-col gap-2">
              {activeSocials()
                .filter((s) => s.id !== 'email')
                .map((s) => (
                  <li key={s.id}>
                    <a href={s.url} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 text-lg">
                      <BrandIcon name={s.id} className="h-4 w-4" />
                      <Roll>{s.label}</Roll>
                      <Arrow className="h-3 w-3 opacity-50" />
                    </a>
                  </li>
                ))}
            </ul>
          </div>

          <form noValidate onSubmit={onSubmit} className="flex flex-col gap-10 md:col-span-8 md:col-start-5">
            <div className="grid gap-10 md:grid-cols-2">
              <Field label="Your name" name="name" value={form.name} error={errors.name} onChange={onChange} />
              <Field label="Your email" name="email" type="email" value={form.email} error={errors.email} onChange={onChange} />
            </div>
            <Field label="Your message" name="message" value={form.message} error={errors.message} onChange={onChange} multiline />

            <div className="flex flex-wrap items-center gap-6">
              <Magnetic>
                <button type="submit" disabled={status === 'sending'} className="btn btn-primary disabled:opacity-60">
                  {status === 'sending' ? 'Sending…' : contact.button} <Arrow direction="right" />
                </button>
              </Magnetic>
              <p role="status" aria-live="polite" className={`max-w-sm text-sm ${status === 'error' ? 'text-accent' : 'text-ink/70'}`}>
                {message}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
