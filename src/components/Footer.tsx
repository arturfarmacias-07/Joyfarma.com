import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import {
  ADDITIONAL_PHONE_CONTACTS,
  OFFICIAL_EMAIL,
  OFFICIAL_PHONE_DISPLAY,
  SOCIAL_PROFILES,
  SocialPlatformId,
  getPhoneCallHref,
  getWhatsAppHref,
} from '../config/contact';
import { LegalDocumentType, PageTab } from '../types/navigation';
import { JoyfarmaCrossIcon } from './Header';

export function SocialPlatformIcon({
  platform,
  className = 'w-4 h-4',
}: {
  platform: SocialPlatformId;
  className?: string;
}) {
  if (platform === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.3-1.5 1.5-1.5h1.7V4.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.3H7.6V14h2.7v8h3.2z" />
      </svg>
    );
  }
  if (platform === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.3 6.7a4.9 4.9 0 0 1-3.1-3.6h-2.9v11.3a2.7 2.7 0 1 1-2.7-2.7c.3 0 .5 0 .8.1V8.9a5.6 5.6 0 0 0-.8-.1A5.6 5.6 0 1 0 16.2 14.4V8.8a7.6 7.6 0 0 0 4.3 1.3V7.2c-.4 0-.8-.2-1.2-.5z" />
    </svg>
  );
}

interface FooterProps {
  onNavigate: (tab: PageTab) => void;
  onOpenLegal: (doc: LegalDocumentType) => void;
}

export function Footer({ onNavigate, onOpenLegal }: FooterProps) {
  return (
    <footer className="bg-[#0F3557] text-white">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 pt-12 pb-7">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 pb-9 border-b border-white/15">
          {/* Column 1: Brand & Description */}
          <div className="md:col-span-4">
            <button
              type="button"
              onClick={() => onNavigate('inicio')}
              className="inline-flex items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-lg"
            >
              <span className="w-7 h-7 rounded-md bg-white text-[#15803D] flex items-center justify-center shrink-0">
                <JoyfarmaCrossIcon className="w-4 h-4" />
              </span>
              <span className="text-[17px] font-extrabold tracking-tight text-white">
                JOYFARMA
              </span>
            </button>
            <p className="mt-3.5 text-[13px] text-slate-200 leading-relaxed max-w-[260px]">
              A sua farmácia de confiança em Luanda.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {SOCIAL_PROFILES.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.platform}: ${social.handle}`}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[12px] font-medium transition-colors"
                >
                  <SocialPlatformIcon platform={social.id} className="w-3.5 h-3.5 shrink-0" />
                  <span>{social.platform}: {social.handle}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links (2-column subgrid matching reference) */}
          <div className="md:col-span-4">
            <h2 className="text-[14px] font-bold text-white mb-4">
              Links rápidos
            </h2>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[13px] text-slate-200">
              <button
                type="button"
                onClick={() => onNavigate('inicio')}
                className="text-left hover:text-white transition-colors w-fit"
              >
                Início
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contactos')}
                className="text-left hover:text-white transition-colors w-fit"
              >
                Contactos
              </button>
              <button
                type="button"
                onClick={() => onNavigate('produtos')}
                className="text-left hover:text-white transition-colors w-fit"
              >
                Produtos
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('privacidade')}
                className="text-left hover:text-white transition-colors w-fit"
              >
                Termos de Privacidade
              </button>
              <button
                type="button"
                onClick={() => onNavigate('sobre')}
                className="text-left hover:text-white transition-colors w-fit"
              >
                Sobre Nós
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('cookies')}
                className="text-left hover:text-white transition-colors w-fit"
              >
                Política de Cookies
              </button>
            </div>
          </div>

          {/* Column 3: Direct Contacts */}
          <div className="md:col-span-4">
            <h2 className="text-[14px] font-bold text-white mb-4">
              Contactos
            </h2>
            <ul className="space-y-2.5 text-[13px] text-slate-200">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
                <a
                  href={getWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors tabular-nums"
                >
                  WhatsApp: {OFFICIAL_PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 tabular-nums">
                  <a
                    href={getPhoneCallHref()}
                    className="hover:text-white transition-colors"
                  >
                    {OFFICIAL_PHONE_DISPLAY}
                  </a>
                  {ADDITIONAL_PHONE_CONTACTS.map((phone) => (
                    <span key={phone.local} className="inline-flex items-center gap-2">
                      <span aria-hidden="true" className="text-white/40">•</span>
                      <a
                        href={phone.href}
                        className="hover:text-white transition-colors"
                      >
                        {phone.display}
                      </a>
                    </span>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${OFFICIAL_EMAIL}`}
                  className="hover:text-white transition-colors"
                >
                  {OFFICIAL_EMAIL}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
                <span>Camama, Luanda - Angola</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
                <span>Horário: Aberto 24h • Todos os dias</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 text-center text-[12px] text-slate-300">
          © 2024 Joyfarma. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
