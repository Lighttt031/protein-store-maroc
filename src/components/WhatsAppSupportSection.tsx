import { useState } from 'react';
import { MessageCircle, Send } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/site';
import { UI_TEXT, useLanguage } from '../context/LanguageContext';

const TEAM_ADVISORS = [
  {
    name: 'Coach Amine - Conseil Nutrition & Whey',
    status: 'En ligne',
    initials: 'CA',
    accent: 'bg-[#123EA3]',
    preset: 'Bonjour Coach Amine, je souhaite un conseil pour choisir ma Whey selon mon objectif.',
  },
  {
    name: 'Service Commandes COD & Suivi',
    status: 'En ligne • Réponses en 5 min',
    initials: 'SC',
    accent: 'bg-emerald-600',
    preset: 'Bonjour, je souhaite passer ou suivre une commande en paiement à la livraison (COD).',
  },
  {
    name: 'Service Après-Vente & Retours',
    status: 'En ligne',
    initials: 'SA',
    accent: 'bg-slate-800',
    preset: 'Bonjour, j’ai besoin d’assistance concernant une commande déjà livrée.',
  },
];

const QUICK_TOPICS = [
  'Commander par WhatsApp',
  'Conseil sur la Whey & Créatine',
  'Suivre ma livraison',
  'Demander un pack personnalisé',
];

export function WhatsAppSupportSection() {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang];
  const [customMsg, setCustomMsg] = useState('');

  const openWhatsApp = (text?: string) => {
    const finalMsg =
      text?.trim() ||
      customMsg.trim() ||
      'Bonjour Protein Store Maroc, je souhaite obtenir des conseils nutrition.';
    window.open(buildWhatsAppUrl(finalMsg), '_blank', 'noopener,noreferrer');
  };

  return (
    <section aria-labelledby="whatsapp-support-heading" className="py-14 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-9">
          <h2
            id="whatsapp-support-heading"
            className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#123EA3]"
          >
            {t.whatsappTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-1.5">{t.whatsappSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Left Card: Team Advisors matching Mockup 8 */}
          <div className="bg-white rounded-2xl border-2 border-[#123EA3] p-6 shadow-xs flex flex-col justify-between">
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                Besoin de conseils ou de commander par WhatsApp ?
              </h3>
              <p className="text-sm text-slate-600 mt-1.5 mb-5">
                Nos experts en nutrition sportive vous répondent en direct de 9h à 23h (7j/7) au{' '}
                <strong className="text-[#123EA3] tabular-nums">{SITE_CONFIG.phoneDisplay}</strong>
              </p>

              <div className="space-y-3">
                {TEAM_ADVISORS.map((advisor) => (
                  <a
                    key={advisor.name}
                    href={buildWhatsAppUrl(advisor.preset)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 p-3.5 rounded-xl border border-slate-200 hover:border-[#123EA3] hover:bg-blue-50/40 transition-all group"
                  >
                    <div className="relative shrink-0">
                      <div
                        className={`w-11 h-11 rounded-full ${advisor.accent} text-white font-extrabold text-xs flex items-center justify-center`}
                      >
                        {advisor.initials}
                      </div>
                      <span
                        className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-white"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-slate-900 group-hover:text-[#123EA3] truncate">
                        {advisor.name}
                      </p>
                      <p className="text-xs text-emerald-700 font-semibold flex items-center gap-1.5 mt-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        {advisor.status}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Card: Interactive WhatsApp Launcher matching Mockup 8 */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div className="bg-[#123EA3] text-white px-5 py-3.5 flex items-center justify-between">
              <span className="text-sm font-extrabold tracking-wide">
                PROTEIN STORE MAROC • Support Client
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" aria-label="En ligne" />
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between space-y-4 bg-slate-50/50">
              <div className="space-y-2.5">
                {QUICK_TOPICS.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => openWhatsApp(topic)}
                    className="w-full text-left px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/40 text-xs sm:text-sm font-semibold text-slate-800 transition-colors flex items-center gap-2"
                  >
                    <span aria-hidden="true">👉</span>
                    <span>{topic}</span>
                  </button>
                ))}
              </div>

              <div className="space-y-3 pt-1">
                <div className="relative">
                  <input
                    type="text"
                    value={customMsg}
                    onChange={(e) => setCustomMsg(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') openWhatsApp();
                    }}
                    placeholder="Écrivez votre message..."
                    aria-label="Écrivez votre message WhatsApp"
                    className="w-full h-11 pl-4 pr-11 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:border-[#123EA3] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => openWhatsApp()}
                    className="absolute right-2 top-2 p-1.5 rounded-lg text-slate-400 hover:text-[#123EA3]"
                    aria-label="Envoyer message"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => openWhatsApp()}
                  className="w-full py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 active:scale-[0.98] text-white font-extrabold text-sm shadow-xs transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  {t.launchWhatsapp}
                </button>

                <p className="text-xs text-center text-slate-500 font-medium">
                  Plus de 15 000 clients conseillés au Maroc
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
