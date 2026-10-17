import React, { useState } from 'react';
import { ChevronDown, Mail, MapPin } from 'lucide-react';
import { CONTACT, CONTACT_INTRO, SOLUTIONS } from '../data/content';
import { Button } from './Button';
import { Kicker } from './Kicker';
import { Reveal } from './Reveal';
import { GithubIcon, InstagramIcon, LinkedinIcon, WhatsappIcon } from './SocialIcons';
import swirlContact from '../assets/img/swirl-contact.jpg';

const fieldCls =
  'peer w-full rounded-[7px] border border-[#15262e] bg-input px-3 text-[16px] text-text outline-none transition-colors focus:border-cyan/60 lg:text-[12px]';
const labelCls = 'pointer-events-none absolute left-3 text-[10.5px] text-text-2';
const Req = () => <span className="text-[#ff5470]">*</span>;

export const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', project: '', service: '', message: '' });
  const [sent, setSent] = useState(false);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  // O WhatsApp abre direto no envio: abrir depois de um setTimeout é bloqueado no Safari do iPhone.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text =
      `*Contato pelo site - LifeSolutions*\n` +
      `*Nome:* ${form.name}\n` +
      `*E-mail:* ${form.email}\n` +
      `*Projeto:* ${form.project}\n` +
      `*Serviço:* ${form.service}\n` +
      `*Mensagem:* ${form.message}`;
    window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    setSent(true);
  };

  return (
    <section id="contato" className="relative overflow-hidden border-t border-[#0f252d] bg-bg-teal">
      <img src={swirlContact} alt="" className="blend-screen absolute right-0 top-0 hidden h-full lg:block" />

      <div className="container-ls relative grid grid-cols-1 gap-10 py-16 lg:grid-cols-[372px_554px_1fr] lg:items-start lg:gap-x-[30px] lg:py-8">
        <Reveal className="lg:pt-[18px]">
          <Kicker>{CONTACT_INTRO.kicker}</Kicker>
          <h2 className="mt-3 text-[27px] font-semibold leading-[32px]">
            {CONTACT_INTRO.title[0]}
            <br />
            {CONTACT_INTRO.title[1]}
          </h2>
          <p className="mt-4 max-w-[352px] text-[12px] leading-[18px] text-text/90">{CONTACT_INTRO.text}</p>
        </Reveal>

        <form
          onSubmit={handleSubmit}
          className="glass-card grid grid-cols-1 gap-[6px] rounded-[14px] bg-surface-2 p-[18px] sm:grid-cols-[224px_1fr] sm:gap-x-5 lg:py-[22px]"
        >
          <div className="flex flex-col gap-[6px]">
            <div className="relative">
              <input id="f-name" required placeholder=" " aria-label="Nome completo" value={form.name} onChange={set('name')} className={`${fieldCls} h-[34px]`} autoComplete="name" />
              <label htmlFor="f-name" className={`${labelCls} top-1/2 -translate-y-1/2 peer-[:not(:placeholder-shown)]:hidden`}>
                Nome completo <Req />
              </label>
            </div>
            <div className="relative">
              <input id="f-email" type="email" required placeholder=" " aria-label="E-mail" value={form.email} onChange={set('email')} className={`${fieldCls} h-[34px]`} autoComplete="email" />
              <label htmlFor="f-email" className={`${labelCls} top-1/2 -translate-y-1/2 peer-[:not(:placeholder-shown)]:hidden`}>
                E-mail <Req />
              </label>
            </div>
            <div className="relative">
              <input id="f-project" required placeholder=" " aria-label="Qual é o seu projeto?" value={form.project} onChange={set('project')} className={`${fieldCls} h-[34px]`} />
              <label htmlFor="f-project" className={`${labelCls} top-1/2 -translate-y-1/2 peer-[:not(:placeholder-shown)]:hidden`}>
                Qual é o seu projeto? <Req />
              </label>
            </div>
            <div className="relative">
              <select
                id="f-service"
                required
                aria-label="Tipo de serviço"
                value={form.service}
                onChange={set('service')}
                className={`${fieldCls} h-[34px] cursor-pointer appearance-none pr-9 ${form.service ? '' : 'text-transparent'}`}
              >
                <option value="" disabled hidden />
                {SOLUTIONS.map((s) => (
                  <option key={s.title} value={s.title} className="bg-surface-2 text-text">
                    {s.title}
                  </option>
                ))}
              </select>
              {!form.service && (
                <label htmlFor="f-service" className={`${labelCls} top-1/2 -translate-y-1/2`}>
                  Tipo de serviço <Req />
                </label>
              )}
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-2" />
            </div>
          </div>

          <div className="flex flex-col">
            <div className="relative">
              <textarea id="f-message" required placeholder=" " aria-label="Mensagem" value={form.message} onChange={set('message')} className={`${fieldCls} h-[96px] resize-y py-2.5`} />
              <label htmlFor="f-message" className={`${labelCls} top-2.5 peer-[:not(:placeholder-shown)]:hidden`}>
                Mensagem <Req />
              </label>
            </div>
            <Button type="submit" className="mt-[18px] h-[42px] w-full text-[11.5px]">
              Enviar mensagem
            </Button>
            {sent && (
              <p role="status" className="mt-2 text-center text-[11px] text-text-2">
                Abrimos o WhatsApp com a sua mensagem.
              </p>
            )}
          </div>
        </form>

        <div className="lg:pl-[42px] lg:pt-[21px]">
          <ul className="space-y-[14px] text-[11.5px] text-text/90">
            <li className="flex items-center gap-[18px]">
              <Mail className="icon-glow h-5 w-5 shrink-0 text-cyan" strokeWidth={1.5} />
              <a href={`mailto:${CONTACT.email}`} className="hover:text-cyan">
                {CONTACT.email}
              </a>
            </li>
            <li className="flex items-center gap-[18px]">
              <WhatsappIcon className="icon-glow h-5 w-5 shrink-0 text-cyan" />
              {CONTACT.phone}
            </li>
            <li className="flex items-start gap-[18px]">
              <MapPin className="icon-glow mt-0.5 h-5 w-5 shrink-0 text-cyan" strokeWidth={1.5} />
              <span className="leading-[17px]">
                {CONTACT.place[0]}
                <br />
                {CONTACT.place[1]}
              </span>
            </li>
          </ul>

          <div className="mt-[24px] flex items-center gap-6 text-text">
            <a href={CONTACT.social.instagram} aria-label="Instagram" className="hover:text-cyan">
              <InstagramIcon className="h-[22px] w-[22px]" />
            </a>
            <a href={CONTACT.social.linkedin} aria-label="LinkedIn" className="hover:text-cyan">
              <LinkedinIcon className="h-5 w-5" />
            </a>
            <a href={CONTACT.social.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-cyan">
              <GithubIcon className="h-[21px] w-[21px]" />
            </a>
          </div>

          <p className="mt-[20px] text-[12.5px] font-medium text-text">{CONTACT_INTRO.closing}</p>
        </div>
      </div>
    </section>
  );
};
