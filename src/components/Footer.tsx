import { Heart, LockKeyhole, MapPin } from "lucide-react";
import InstagramIcon from "./InstagramIcon";
import FacebookIcon from "./FacebookIcon";
import WhatsAppIcon from "./WhatsAppIcon";
import ToothIcon from "./ToothIcon";
import { useSite } from "../context/ChannelNameContext";
import { buildMapsLink } from "../data/site";

const QUICK_LINKS = [
  { href: "#home", label: "Accueil" },
  { href: "#services", label: "Nos services" },
  { href: "#tour", label: "Visite du cabinet" },
  { href: "#why", label: "Pourquoi nous" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  const { settings, requestPersonalize } = useSite();
  const displayName = settings.channelName.trim() || "Nom de votre chaîne";
  const mapsLink = buildMapsLink(settings.mapsUrl);
  const whatsappNumber = settings.whatsappNumber.replace(/\D/g, "");

  return (
    <footer className="relative overflow-hidden border-t border-emerald-100 bg-gradient-to-b from-emerald-50/70 to-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 right-1/4 h-64 w-64 rounded-full bg-emerald-100/50 blur-3xl" />
        <ToothIcon className="absolute bottom-8 left-8 h-16 w-16 text-emerald-100" />
        <ToothIcon className="absolute left-1/3 top-10 h-10 w-10 text-emerald-50" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <a href="#home" className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-200">
                <ToothIcon className="h-6 w-6" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-heading text-lg font-extrabold tracking-tight text-slate-800">{displayName}</span>
                <span className="text-[11px] font-bold text-emerald-600">Dentiste — Cabinet dentaire</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-7 text-slate-500">
              Un cabinet dentaire moderne qui allie technologies de pointe et accueil humain, pour un sourire sain qui dure toute une vie.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {settings.showInstagram && (
                <a href={settings.instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-xl border border-emerald-100 bg-white text-slate-500 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:bg-gradient-to-tr hover:from-amber-400 hover:via-rose-500 hover:to-purple-500 hover:text-white">
                  <InstagramIcon className="h-5 w-5" />
                </a>
              )}
              {settings.showFacebook && (
                <a href={settings.facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-xl border border-emerald-100 bg-white text-slate-500 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:bg-blue-600 hover:text-white">
                  <FacebookIcon className="h-5 w-5" />
                </a>
              )}
              {settings.showWhatsApp && (
                <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="grid h-10 w-10 place-items-center rounded-xl border border-emerald-100 bg-white text-slate-500 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:bg-[#25D366] hover:text-white">
                  <WhatsAppIcon className="h-5 w-5" />
                </a>
              )}
              {settings.showMaps && (
                <a href={mapsLink} target="_blank" rel="noreferrer" aria-label="Google Maps" className="grid h-10 w-10 place-items-center rounded-xl border border-emerald-100 bg-white text-slate-500 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:bg-gradient-to-tr hover:from-emerald-500 hover:to-teal-500 hover:text-white">
                  <MapPin className="h-5 w-5" />
                </a>
              )}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-base font-extrabold tracking-tight text-slate-800">Liens rapides</h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="group inline-flex items-center gap-2 text-sm font-bold text-slate-500 transition-colors hover:text-emerald-600">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 transition-all duration-300 group-hover:bg-emerald-500 group-hover:shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                    <span className="transition-transform duration-300 group-hover:translate-x-1">{link.label}</span>
                  </a>
                </li>
              ))}
              <li>
                <button onClick={requestPersonalize} className="group inline-flex items-center gap-2 text-sm font-bold text-slate-500 transition-colors hover:text-emerald-600">
                  <LockKeyhole className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="transition-transform duration-300 group-hover:translate-x-1">Personnaliser le site</span>
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-base font-extrabold tracking-tight text-slate-800">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-500">
              {settings.showMaps && (
                <li className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-emerald-100 text-emerald-600">
                    <MapPin className="h-4 w-4" />
                  </span>
                  {settings.address}
                </li>
              )}
              {settings.showWhatsApp && (
                <li className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#25D366]/20 text-[#25D366]">
                    <WhatsAppIcon className="h-4 w-4" />
                  </span>
                  <span dir="ltr">{settings.whatsappNumber}</span>
                </li>
              )}
              {settings.showInstagram && (
                <li className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-emerald-100 text-emerald-600">
                    <InstagramIcon className="h-4 w-4" />
                  </span>
                  <span dir="ltr">{settings.instagramHandle}</span>
                </li>
              )}
              {settings.showFacebook && (
                <li className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-blue-100 text-blue-600">
                    <FacebookIcon className="h-4 w-4" />
                  </span>
                  <span dir="ltr">{settings.facebookHandle}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-emerald-100 pt-6 text-sm text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} {displayName} — Tous droits réservés.</p>
          <p className="flex items-center gap-1.5">
            Fait avec soin pour
            <Heart className="h-3.5 w-3.5 animate-pulse-dot fill-rose-400 text-rose-400" />
            des sourires sains
          </p>
        </div>
      </div>
    </footer>
  );
}
