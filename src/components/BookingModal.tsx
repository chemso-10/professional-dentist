import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  CalendarCheck,
  CalendarDays,
  Check,
  Clock,
  Phone,
  User,
  X,
} from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { useSite } from "../context/ChannelNameContext";

/* ---------- Types ---------- */
interface BookingData {
  name: string;
  phone: string;
  date: string;
  time: string;
  reason: string;
}

const TIME_SLOTS = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "13:00", "13:30", "14:00", "14:30", "15:00",
  "15:30", "16:00", "16:30", "17:00", "17:30",
];

const REASONS = [
  "Consultation générale",
  "Blanchiment des dents",
  "Orthodontie / Bagues",
  "Implant dentaire",
  "Détartrage",
  "Douleur dentaire urgente",
  "Dentisterie pédiatrique",
  "Autre",
];

/* Construit le message WhatsApp avec les détails du rendez-vous */
function buildWhatsAppMessage(data: BookingData, clinicName: string) {
  return encodeURIComponent(
    `🦷 *Demande de rendez-vous — ${clinicName}*\n\n` +
    `👤 Nom : ${data.name}\n` +
    `📱 Téléphone : ${data.phone}\n` +
    `📅 Date souhaitée : ${data.date}\n` +
    `⏰ Heure souhaitée : ${data.time}\n` +
    `📋 Motif : ${data.reason}\n\n` +
    `Bonjour, je souhaite prendre rendez-vous au cabinet dentaire. Merci de confirmer ma demande.`
  );
}

/* ---------- Composant principal ---------- */
interface BookingModalProps {
  open: boolean;
  onClose: () => void;
}

export default function BookingModal({ open, onClose }: BookingModalProps) {
  const { settings } = useSite();
  const clinicName = settings.channelName.trim() || "Cabinet Dentaire";
  const whatsappNumber = settings.whatsappNumber.replace(/\D/g, "");

  const [data, setData] = useState<BookingData>({
    name: "", phone: "", date: "", time: "", reason: REASONS[0],
  });
  const [step, setStep] = useState<"form" | "confirm">("form");
  const modalRef = useRef<HTMLDivElement>(null);

  /* Réinitialiser à l'ouverture */
  useEffect(() => {
    if (open) { setData({ name: "", phone: "", date: "", time: "", reason: REASONS[0] }); setStep("form"); }
  }, [open]);

  /* Bloquer le scroll + touche Échap */
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", handler); };
  }, [open, onClose]);

  const patch = (key: keyof BookingData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => setData((prev) => ({ ...prev, [key]: e.target.value }));

  const isValid = data.name.trim() && data.phone.trim() && data.date && data.time;

  /* Soumettre → envoyer via WhatsApp */
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    const msg = buildWhatsAppMessage(data, clinicName);
    const url = `https://wa.me/${whatsappNumber}?text=${msg}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setStep("confirm");
  };

  const today = new Date().toISOString().split("T")[0];

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[110] flex items-end justify-center p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-title"
    >
      {/* Fond */}
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Carte modale */}
      <div
        ref={modalRef}
        className="animate-lightbox relative flex max-h-[95dvh] w-full flex-col overflow-hidden rounded-t-[2rem] border border-emerald-100 bg-white shadow-2xl shadow-emerald-900/20 sm:max-h-[90vh] sm:max-w-lg sm:rounded-[2rem]"
      >
        {/* En-tête */}
        <div className="relative flex items-center justify-between gap-3 border-b border-emerald-100 bg-gradient-to-r from-emerald-50/80 via-white to-teal-50/50 px-6 py-5">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-200">
              <CalendarCheck className="h-5 w-5" />
            </span>
            <div>
              <h2 id="booking-title" className="font-heading text-lg font-extrabold tracking-tight text-slate-800">
                Prendre rendez-vous
              </h2>
              <p className="text-xs font-bold text-emerald-600">Envoyé via WhatsApp — réponse rapide</p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Fermer"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-emerald-100 text-slate-400 transition-all hover:bg-emerald-50 hover:text-emerald-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Corps */}
        <div className="flex-1 overflow-y-auto">
          {step === "form" ? (
            <form onSubmit={handleSubmit} className="space-y-4 px-6 py-6">
              {/* Nom */}
              <label className="block">
                <span className="mb-1.5 flex items-center gap-1.5 text-sm font-bold text-slate-700">
                  <User className="h-3.5 w-3.5 text-emerald-500" /> Votre nom complet *
                </span>
                <input
                  type="text"
                  required
                  value={data.name}
                  onChange={patch("name")}
                  placeholder="Ex : Ahmed Benali"
                  className="w-full rounded-2xl border-2 border-emerald-100 bg-emerald-50/40 px-4 py-3 text-sm font-medium text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100"
                />
              </label>

              {/* Téléphone */}
              <label className="block">
                <span className="mb-1.5 flex items-center gap-1.5 text-sm font-bold text-slate-700">
                  <Phone className="h-3.5 w-3.5 text-emerald-500" /> Numéro de téléphone *
                </span>
                <input
                  type="tel"
                  required
                  value={data.phone}
                  onChange={patch("phone")}
                  placeholder="Ex : 0555 123 456"
                  dir="ltr"
                  className="w-full rounded-2xl border-2 border-emerald-100 bg-emerald-50/40 px-4 py-3 text-sm font-medium text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100"
                />
              </label>

              {/* Date et heure */}
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="mb-1.5 flex items-center gap-1.5 text-sm font-bold text-slate-700">
                    <CalendarDays className="h-3.5 w-3.5 text-emerald-500" /> Date *
                  </span>
                  <input
                    type="date"
                    required
                    min={today}
                    value={data.date}
                    onChange={patch("date")}
                    dir="ltr"
                    className="w-full rounded-2xl border-2 border-emerald-100 bg-emerald-50/40 px-3 py-3 text-sm font-medium text-slate-700 outline-none transition-all focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 flex items-center gap-1.5 text-sm font-bold text-slate-700">
                    <Clock className="h-3.5 w-3.5 text-emerald-500" /> Heure *
                  </span>
                  <select
                    required
                    value={data.time}
                    onChange={patch("time")}
                    dir="ltr"
                    className="w-full rounded-2xl border-2 border-emerald-100 bg-emerald-50/40 px-3 py-3 text-sm font-medium text-slate-700 outline-none transition-all focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100"
                  >
                    <option value="">-- Heure --</option>
                    {TIME_SLOTS.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </label>
              </div>

              {/* Motif */}
              <label className="block">
                <span className="mb-1.5 block text-sm font-bold text-slate-700">Motif de la visite</span>
                <select
                  value={data.reason}
                  onChange={patch("reason")}
                  className="w-full rounded-2xl border-2 border-emerald-100 bg-emerald-50/40 px-4 py-3 text-sm font-medium text-slate-700 outline-none transition-all focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100"
                >
                  {REASONS.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
              </label>

              <p className="rounded-2xl border border-emerald-100 bg-emerald-50/60 px-4 py-3 text-xs leading-5 text-emerald-800">
                📱 Votre demande sera envoyée directement via <strong>WhatsApp</strong> au cabinet. Vous recevrez une confirmation dans les plus brefs délais.
              </p>

              {/* Bouton envoyer */}
              <button
                type="submit"
                disabled={!isValid}
                className="btn-shine flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] py-3.5 text-sm font-bold text-white shadow-lg shadow-green-200 transition-all hover:scale-[1.02] hover:bg-[#1db954] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Envoyer ma demande via WhatsApp
              </button>
            </form>
          ) : (
            /* Confirmation */
            <div className="flex flex-col items-center px-6 py-10 text-center">
              <span className="grid h-20 w-20 place-items-center rounded-3xl bg-emerald-100 text-emerald-600">
                <Check className="h-10 w-10" />
              </span>
              <h3 className="mt-5 font-heading text-2xl font-extrabold tracking-tight text-slate-800">
                Demande envoyée !
              </h3>
              <p className="mt-3 max-w-xs text-sm leading-7 text-slate-500">
                Votre demande de rendez-vous a été envoyée au cabinet via WhatsApp.
                Vous recevrez une confirmation bientôt. Merci !
              </p>
              <div className="mt-6 rounded-2xl border border-emerald-100 bg-emerald-50 px-5 py-4 text-sm text-emerald-800">
                <p><strong>Nom :</strong> {data.name}</p>
                <p className="mt-1"><strong>Date :</strong> {data.date} à {data.time}</p>
                <p className="mt-1"><strong>Motif :</strong> {data.reason}</p>
              </div>
              <button
                onClick={onClose}
                className="btn-shine mt-6 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-l from-emerald-600 to-teal-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-200 transition-transform hover:scale-105"
              >
                Fermer
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
