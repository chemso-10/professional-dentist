import { useEffect, useState } from "react";
import { CalendarCheck, LockKeyhole, Menu, Settings2, X } from "lucide-react";
import ToothIcon from "./ToothIcon";
import WhatsAppIcon from "./WhatsAppIcon";
import BookingModal from "./BookingModal";
import { useSite } from "../context/ChannelNameContext";

const LINKS = [
  { href: "#home", label: "Accueil" },
  { href: "#services", label: "Nos services" },
  { href: "#tour", label: "Visite du cabinet" },
  { href: "#why", label: "Pourquoi nous" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const { settings, isOwner, requestPersonalize } = useSite();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const displayName = settings.channelName.trim() || "Nom de votre chaîne";

  const handlePersonalize = () => {
    setOpen(false);
    requestPersonalize();
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "glass border-b border-emerald-100/70 shadow-lg shadow-emerald-100/50" : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 lg:px-8">
          <a href="#home" className="flex items-center gap-3" aria-label="Retour à l'accueil">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-200 transition-transform duration-500 hover:rotate-6 hover:scale-105">
              <ToothIcon className="h-6 w-6" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className={`font-heading text-lg font-extrabold tracking-tight ${settings.channelName.trim() ? "text-slate-800" : "text-slate-400"}`}>
                {displayName}
              </span>
              <span className="text-[11px] font-bold text-emerald-600">Dentiste — Cabinet dentaire</span>
            </span>
          </a>

          <ul className="hidden items-center gap-5 xl:flex">
            {LINKS.map((link) => (
              <li key={link.href} className="flex items-center gap-5">
                <a
                  href={link.href}
                  className="relative whitespace-nowrap text-sm font-bold text-slate-600 transition-colors duration-300 after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-emerald-500 after:transition-all after:duration-300 hover:text-emerald-600 hover:after:w-full"
                >
                  {link.label}
                </a>
                {link.href === "#why" && (
                  <button
                    onClick={handlePersonalize}
                    title={isOwner ? "Ouvrir la personnalisation" : "Accès propriétaire"}
                    className={`relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm font-bold transition-all duration-300 ${
                      isOwner
                        ? "border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-500 hover:text-white"
                        : "border-dashed border-emerald-200 text-slate-500 hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-700"
                    }`}
                  >
                    {isOwner ? <Settings2 className="h-3.5 w-3.5" /> : <LockKeyhole className="h-3.5 w-3.5 text-emerald-500" />}
                    Personnaliser le site
                    {isOwner && <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-emerald-500" />}
                  </button>
                )}
              </li>
            ))}
          </ul>

          <div className="hidden xl:block">
            <button
              onClick={() => setBookingOpen(true)}
              className="btn-shine inline-flex items-center gap-2 rounded-full bg-gradient-to-l from-emerald-600 to-teal-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-emerald-200 transition-transform duration-300 hover:scale-105"
            >
              <CalendarCheck className="h-4 w-4" />
              Prendre rendez-vous
            </button>
          </div>

          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="grid h-11 w-11 place-items-center rounded-2xl border border-emerald-200 bg-white/80 text-emerald-700 shadow-sm transition-all hover:bg-emerald-50 xl:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        <div className={`overflow-hidden transition-all duration-500 xl:hidden ${open ? "max-h-[32rem] opacity-100" : "max-h-0 opacity-0"}`}>
          <ul className="glass mx-4 mb-4 space-y-1 rounded-3xl border border-emerald-100 p-4 shadow-xl shadow-emerald-100/60">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 text-[15px] font-bold text-slate-600 transition-colors hover:bg-emerald-50 hover:text-emerald-700"
                >
                  {link.label}
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                </a>
                {link.href === "#why" && (
                  <button
                    onClick={handlePersonalize}
                    className="mt-1 flex w-full items-center justify-between rounded-2xl border border-dashed border-emerald-200 px-4 py-3 text-[15px] font-bold text-emerald-700 transition-colors hover:border-solid hover:bg-emerald-50"
                  >
                    <span className="flex items-center gap-2">
                      {isOwner ? <Settings2 className="h-4 w-4" /> : <LockKeyhole className="h-4 w-4" />}
                      Personnaliser le site
                    </span>
                    <span className={`h-1.5 w-1.5 rounded-full ${isOwner ? "animate-pulse-dot bg-emerald-500" : "bg-emerald-300"}`} />
                  </button>
                )}
              </li>
            ))}
            <li className="pt-2">
              <button
                onClick={() => { setOpen(false); setBookingOpen(true); }}
                className="btn-shine flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-emerald-600 to-teal-500 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-200"
              >
                <CalendarCheck className="h-4 w-4" />
                Prendre rendez-vous
              </button>
            </li>
            {settings.showWhatsApp && (
              <li>
                <a
                  href={`https://wa.me/${settings.whatsappNumber.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-4 py-3 text-sm font-bold text-white"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Écrire sur WhatsApp
                </a>
              </li>
            )}
          </ul>
        </div>
      </header>

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  );
}
