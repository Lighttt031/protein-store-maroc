import { useState } from 'react';
import { MessageCircle, Minus, Plus, Search } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/site';
import { UI_TEXT, useLanguage } from '../context/LanguageContext';
import { FAQ_ITEMS } from '../data/faq';

export function FaqSection() {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang];
  const [query, setQuery] = useState('');
  const [openIds, setOpenIds] = useState<string[]>(['faq-authenticite', 'faq-cod']);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const filteredFaqs = FAQ_ITEMS.filter((item) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q) ||
      item.questionAr.includes(q)
    );
  });

  return (
    <section aria-labelledby="faq-section-heading" className="py-14 bg-slate-50/70 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2
            id="faq-section-heading"
            className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#123EA3]"
          >
            {t.faqTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-1.5">{t.faqSubtitle}</p>

          <div className="mt-5 relative max-w-xl mx-auto flex">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.faqSearchPlaceholder}
              aria-label={t.faqSearchPlaceholder}
              className="w-full h-11 pl-4 pr-12 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:border-[#123EA3] focus:outline-none focus:ring-2 focus:ring-[#123EA3]/20"
            />
            <span className="absolute right-0 top-0 bottom-0 w-11 rounded-r-xl bg-[#123EA3] text-white flex items-center justify-center pointer-events-none">
              <Search className="w-4 h-4" />
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredFaqs.map((item) => {
              const isOpen = openIds.includes(item.id);
              const qText = lang === 'ar' ? item.questionAr : item.question;
              const aText = lang === 'ar' ? item.answerAr : item.answer;
              return (
                <article
                  key={item.id}
                  className="bg-white rounded-xl border border-slate-200 shadow-tactile overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-start justify-between gap-3 p-4 text-left hover:bg-slate-50/70 transition-colors"
                  >
                    <h3 className="text-sm font-bold text-slate-900 leading-snug">{qText}</h3>
                    <span className="text-[#123EA3] shrink-0 mt-0.5 transition-transform duration-200">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  <div className="accordion-grid" data-open={isOpen ? 'true' : 'false'}>
                    <div className="accordion-inner">
                      <div className="px-4 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-2.5">
                        {aText}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="lg:col-span-3 bg-gradient-to-br from-slate-950 to-[#0E3293] text-white border border-slate-800 rounded-2xl p-5 text-center space-y-3 shadow-lg">
            <h3 className="text-base font-extrabold">{t.needImmediateHelp}</h3>
            <p className="text-xs text-blue-100">
              Conseillers basés à Marrakech disponibles {SITE_CONFIG.openingHours}
            </p>
            <a
              href={buildWhatsAppUrl('Bonjour Protein Store Maroc, j’ai une question avant de commander.')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black transition-colors shadow-xs"
            >
              <MessageCircle className="w-4 h-4" />
              {t.contactWhatsapp}
            </a>
            <p className="text-sm font-extrabold text-amber-300 tabular-nums">
              {SITE_CONFIG.phoneDisplay}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
