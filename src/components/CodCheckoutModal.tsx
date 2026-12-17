import React, { useEffect, useState } from 'react';
import { CheckCircle2, MapPin, MessageCircle, Phone, ShieldCheck, Truck, User, X } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/site';
import { useCart } from '../context/CartContext';
import { MOROCCAN_CITIES } from '../data/cities';

export function CodCheckoutModal() {
  const {
    isCodModalOpen,
    closeCodModal,
    items,
    directCodItem,
    subtotal: cartSubtotal,
    clearCart,
  } = useCart();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Marrakech');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [orderRef, setOrderRef] = useState<string | null>(null);

  useEffect(() => {
    if (!isCodModalOpen) {
      setOrderRef(null);
      setError('');
    }
  }, [isCodModalOpen]);

  useEffect(() => {
    if (!isCodModalOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCodModal();
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [isCodModalOpen, closeCodModal]);

  if (!isCodModalOpen) return null;

  const orderLines = directCodItem
    ? [
        {
          name: directCodItem.product.shortName,
          flavor: directCodItem.flavor,
          size: directCodItem.size,
          quantity: directCodItem.quantity,
          lineTotal: directCodItem.price * directCodItem.quantity,
        },
      ]
    : items.map((i) => ({
        name: i.name,
        flavor: i.flavor,
        size: i.size,
        quantity: i.quantity,
        lineTotal: i.price * i.quantity,
      }));

  const effectiveSubtotal = directCodItem
    ? directCodItem.price * directCodItem.quantity
    : cartSubtotal;
  const effectiveShipping =
    effectiveSubtotal >= SITE_CONFIG.freeShippingThreshold ? 0 : SITE_CONFIG.standardShippingFee;
  const effectiveTotal = effectiveSubtotal + effectiveShipping;

  const buildOrderWhatsAppSummary = (refCode: string) => {
    const linesText = orderLines
      .map((l) => `- ${l.quantity}x ${l.name} (${l.flavor}, ${l.size}) : ${l.lineTotal} DH`)
      .join('\n');
    return `Bonjour Protein Store Maroc !\nNouvelle commande COD (${refCode}) :\n${linesText}\n\nSous-total : ${effectiveSubtotal} DH\nLivraison : ${
      effectiveShipping === 0 ? 'GRATUITE' : `${effectiveShipping} DH`
    }\nTotal à payer à la livraison : ${effectiveTotal} DH\n\nClient : ${fullName}\nTéléphone : ${phone}\nVille : ${city}\nAdresse : ${address}${
      notes ? `\nNote : ${notes}` : ''
    }`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/[\s.-]/g, '');
    if (fullName.trim().length < 3) {
      setError('Veuillez saisir votre nom complet.');
      return;
    }
    if (!/^(\+?212|0)[5-7]\d{8}$/.test(cleanedPhone)) {
      setError('Veuillez entrer un numéro marocain valide (ex: 06 04 47 38 51).');
      return;
    }
    if (address.trim().length < 5) {
      setError('Veuillez préciser votre quartier / adresse de livraison.');
      return;
    }
    setError('');
    const randomCode = `PSM-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderRef(randomCode);
    if (!directCodItem) {
      clearCart();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Commande rapide Paiement à la Livraison"
    >
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-[2px]" onClick={closeCodModal} />

      <div className="relative z-10 w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#123EA3] text-white">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold tracking-tight">
              Commande Rapide — Paiement à la Livraison
            </h2>
            <p className="text-xs text-blue-100">
              Livraison 24-48h au Maroc • Vérifiez votre colis avant de payer
            </p>
          </div>
          <button
            type="button"
            onClick={closeCodModal}
            className="p-1.5 rounded-lg text-blue-100 hover:text-white hover:bg-white/10"
            aria-label="Fermer la fenêtre de commande"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          {orderRef ? (
            <div className="text-center py-4 space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  Commande enregistrée • Réf {orderRef}
                </p>
                <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                  Merci {fullName} !
                </h3>
                <p className="text-sm text-slate-600 mt-1.5">
                  Notre équipe à Marrakech vous contactera sous peu au{' '}
                  <strong className="tabular-nums">{phone}</strong> pour confirmer l’expédition vers{' '}
                  <strong>{city}</strong>.
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-left text-sm space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-600">Montant total (COD) :</span>
                  <span className="font-extrabold text-[#123EA3] tabular-nums">
                    {effectiveTotal} {SITE_CONFIG.currency}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Livraison :</span>
                  <span className="font-semibold text-slate-900">
                    {city === 'Marrakech' ? 'Express 2-4h (Marrakech)' : 'Express 24-48h'}
                  </span>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(buildOrderWhatsAppSummary(orderRef))}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Confirmer en 1 clic sur WhatsApp
              </a>

              <button
                type="button"
                onClick={closeCodModal}
                className="w-full py-2.5 text-xs font-bold text-slate-500 hover:text-slate-800"
              >
                Retour à la boutique
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Order Summary Box */}
              <div className="bg-slate-50 rounded-xl border border-slate-200 p-3.5 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <span>Récapitulatif ({orderLines.length} article{orderLines.length > 1 ? 's' : ''})</span>
                  <span className="text-[#123EA3] tabular-nums">
                    Total : {effectiveTotal} {SITE_CONFIG.currency}
                  </span>
                </div>
                <ul className="space-y-1 text-xs text-slate-700">
                  {orderLines.map((line, i) => (
                    <li key={i} className="flex justify-between gap-2">
                      <span className="truncate">
                        {line.quantity}x {line.name} ({line.flavor})
                      </span>
                      <span className="font-bold tabular-nums shrink-0">{line.lineTotal} DH</span>
                    </li>
                  ))}
                  <li className="flex justify-between text-slate-500 pt-1 border-t border-slate-200">
                    <span>Frais de livraison</span>
                    <span className="font-bold text-emerald-700">
                      {effectiveShipping === 0 ? 'GRATUITE' : `${effectiveShipping} DH`}
                    </span>
                  </li>
                </ul>
              </div>

              {error && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs font-semibold text-red-700"
                >
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="cod-fullname" className="block text-xs font-bold text-slate-700 mb-1">
                    Nom complet *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      id="cod-fullname"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Ex: Youssef El Amrani"
                      className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 focus:border-[#123EA3] focus:outline-none focus:ring-2 focus:ring-[#123EA3]/20"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="cod-phone" className="block text-xs font-bold text-slate-700 mb-1">
                    Téléphone / WhatsApp *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      id="cod-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="06 04 47 38 51"
                      className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 focus:border-[#123EA3] focus:outline-none focus:ring-2 focus:ring-[#123EA3]/20 tabular-nums"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="cod-city" className="block text-xs font-bold text-slate-700 mb-1">
                  Ville au Maroc *
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <select
                    id="cod-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:border-[#123EA3] focus:outline-none focus:ring-2 focus:ring-[#123EA3]/20"
                  >
                    {MOROCCAN_CITIES.map((c) => (
                      <option key={c.slug} value={c.name}>
                        {c.name} ({c.deliveryTime})
                      </option>
                    ))}
                    <option value="Autre ville au Maroc">Autre ville au Maroc (24h-48h)</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="cod-address" className="block text-xs font-bold text-slate-700 mb-1">
                  Adresse / Quartier de livraison *
                </label>
                <input
                  id="cod-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Ex: Guéliz, Avenue Mohammed V, Immeuble 12"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:border-[#123EA3] focus:outline-none focus:ring-2 focus:ring-[#123EA3]/20"
                />
              </div>

              <div>
                <label htmlFor="cod-notes" className="block text-xs font-bold text-slate-700 mb-1">
                  Créneau souhaité ou remarque (Optionnel)
                </label>
                <input
                  id="cod-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ex: Livraison après 17h"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:border-[#123EA3] focus:outline-none focus:ring-2 focus:ring-[#123EA3]/20"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 pt-1">
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Vérification colis possible
                </span>
                <span className="inline-flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-[#123EA3]" /> Expédition depuis Marrakech
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-[#123EA3] hover:bg-[#0E3293] active:scale-[0.98] text-white font-extrabold text-sm shadow-sm transition-all"
              >
                VALIDER MA COMMANDE ({effectiveTotal} {SITE_CONFIG.currency})
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
