import React from 'react';
import { Check, Mail } from 'lucide-react';
import { CONTACT, CONTACT_INTRO } from '../data/content';
import { Kicker } from './Kicker';
import { Reveal } from './Reveal';
import { GithubIcon, InstagramIcon, LinkedinIcon, WhatsappIcon } from './SocialIcons';
import swirlContact from '../assets/img/swirl-contact.webp';

export const Contact: React.FC = () => {
  const c = CONTACT_INTRO;
  const whatsappUrl = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(c.message)}`;

  return (
    <section id="contato" className="relative overflow-hidden border-t border-[#0f252d] bg-[#000f16]/75">
      <img src={swirlContact} alt="" className="deco absolute right-0 top-0 hidden h-full lg:block" />

      <div className="container-ls relative grid grid-cols-1 gap-10 py-16 lg:grid-cols-[1fr_340px] lg:items-center lg:gap-16 lg:py-14">
        <Reveal>
          <Kicker>{c.kicker}</Kicker>
          <h2 className="mt-3 text-[28px] font-semibold leading-[1.2] sm:text-[34px]">
            {c.title[0]} <span className="text-cyan">{c.title[1]}</span>
          </h2>
          {c.paragraphs.map((p, i) => (
            <p key={i} className="mt-4 max-w-[640px] text-[14px] leading-[24px] text-text/90">
              {p}
            </p>
          ))}
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            {c.perks.map((perk) => (
              <li key={perk} className="flex items-center gap-2 text-[12.5px] text-text-2">
                <Check className="h-4 w-4 text-cyan" strokeWidth={2.2} />
                {perk}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <div className="glass-card rounded-[14px] p-6 text-center sm:p-7">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-gradient inline-flex h-[52px] w-full items-center justify-center gap-3 rounded-full px-6 text-[14px] font-semibold transition-all hover:-translate-y-0.5"
            >
              <WhatsappIcon className="h-5 w-5 shrink-0" />
              {c.cta}
            </a>
            <p className="mt-3 text-[11.5px] text-text-2">{CONTACT.phone}</p>

            <div className="my-5 h-px bg-white/10" />

            <div className="flex items-center justify-center gap-3 text-[12px] text-text/90">
              <Mail className="icon-glow h-[18px] w-[18px] shrink-0 text-cyan" strokeWidth={1.5} />
              <a href={`mailto:${CONTACT.email}`} className="hover:text-cyan">
                {CONTACT.email}
              </a>
            </div>
            <div className="mt-5 flex items-center justify-center gap-6 text-text">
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
          </div>
        </Reveal>
      </div>
    </section>
  );
};
