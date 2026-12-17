import { useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/site';

const QUICK_PROMPTS = [
  'Commander par WhatsApp (COD)',
  'Conseil sur la Whey & Créatine',
  'Suivre ma livraison au Maroc',
  'Demander un pack personnalisé',
];

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');

  const handleLaunch = (customMsg?: string) => {
    const text =
      customMsg?.trim() ||
      message.trim() ||
      'Bonjour Protein Store Maroc, je souhaite avoir un conseil nutrition ou passer commande.';
    window.open(buildWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open && (
        <div
          className="mb-3 w-80 sm:w-96 bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden"
          role="dialog"
          aria-label="Centre d'aide WhatsApp Protein Store Maroc"
        >
          {/* Header matching Mockup 8 */}
          <div className="bg-[#123EA3] text-white px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <div>
                <p className="text-xs font-extrabold tracking-wide">
                  PROTEIN STORE MAROC • Support Client
                </p>
                <p className="text-[11px] text-blue-100">
                  Réponses rapides 7j/7 (9h - 23h) • {SITE_CONFIG.phoneDisplay}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1 rounded-lg text-blue-100 hover:text-white hover:bg-white/10"
              aria-label="Fermer l'assistant WhatsApp"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-3 bg-slate-50/70">
            <div className="space-y-2">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleLaunch(prompt)}
                  className="w-full text-left px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/40 text-xs font-semibold text-slate-800 transition-colors flex items-center gap-2"
                >
                  <span aria-hidden="true">👉</span>
                  <span>{prompt}</span>
                </button>
              ))}
            </div>

            <div className="relative pt-1">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleLaunch();
                }}
                placeholder="Écrivez votre message..."
                className="w-full h-10 pl-3.5 pr-10 rounded-xl border border-slate-300 bg-white text-xs text-slate-900 focus:border-[#123EA3] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => handleLaunch()}
                className="absolute right-2 top-2.5 p-1.5 rounded-lg text-slate-400 hover:text-[#123EA3]"
                aria-label="Envoyer sur WhatsApp"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleLaunch()}
              className="w-full py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-extrabold shadow-xs transition-colors flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              Lancer la discussion WhatsApp
            </button>
            <p className="text-[11px] text-center text-slate-500">
              Plus de 15 000 clients conseillés au Maroc
            </p>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="group inline-flex items-center gap-2 px-3.5 py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-extrabold text-xs shadow-lg hover:shadow-xl transition-all"
        aria-label="Ouvrir le support WhatsApp"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden lg:inline">WhatsApp</span>
      </button>
    </div>
  );
}
