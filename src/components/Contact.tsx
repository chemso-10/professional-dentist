import { useState } from "react";
import { ArrowUpRight, Clock, LockKeyhole, MapPin } from "lucide-react";
import InstagramIcon from "./InstagramIcon";
import FacebookIcon from "./FacebookIcon";
import WhatsAppIcon from "./WhatsAppIcon";
import BookingModal from "./BookingModal";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { useSite } from "../context/ChannelNameContext";
import { buildMapsEmbed, buildMapsLink } from "../data/site";

export default function Contact() {
  const { settings } = useSite();
  const mapsLink = buildMapsLink(settings.mapsUrl);
  const mapsEmbed = buildMapsEmbed(settings.mapsUrl);
  const whatsappNumber = settings.whatsappNumber.replace(/\D/g, "");
  const [bookingOpen, setBookingOpen] = useState(false);

  const hasCards = settings.showInstagram || settings.showFacebook || settings.showMaps;

  return (
    <section id="contact" className="relative overflow-hidden py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-emerald-50/50 to-white" />
        <div className="absolute -right-28 top-24 h-80 w-80 rounded-full bg-emerald-100/60 blur-3xl animate-blob" />
        <div className="absolute -left-28 bottom-24 h-80 w-80 rounded-full bg-teal-100/50 blur-3xl animate-blob anim-delay-3" />
      </div>

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          badge="Contactez-nous"
          title="Nous sommes à un message de vous"
          desc="Gérez l'affichage des moyens de contact depuis l'espace propriétaire, sans perdre vos informations enregistrées."
        />

        {hasCards && (
          <div className="grid gap-6 md:grid-cols-3">
            {settings.showInstagram && (
              <Reveal>
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative flex h-full flex-col items-center overflow-hidden rounded-3xl border border-emerald-100 bg-white p-8 text-center shadow-sm transition-all duration-500 hover:-translate-y-2.5 hover:shadow-2xl hover:shadow-rose-200/60"
                >
                  <div className="relative grid h-24 w-24 place-items-center">
                    <span className="absolute inset-2 rounded-[1.4rem] bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-500 opacity-30 ping-ring" />
                    <span className="relative grid h-16 w-16 animate-float-soft place-items-center rounded-2xl bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-500 text-white shadow-lg shadow-rose-200 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                      <InstagramIcon className="h-8 w-8" />
                    </span>
                  </div>
                  <h3 className="mt-6 font-heading text-xl font-extrabold tracking-tight text-slate-800">Instagram</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-500">Conseils, avant/après et actualités de notre cabinet au quotidien.</p>
                  <span dir="ltr" className="mt-3 text-sm font-extrabold text-rose-500">{settings.instagramHandle}</span>
                  <span className="btn-shine mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-500 px-6 py-2.5 text-sm font-bold text-white transition-transform duration-300 group-hover:scale-105">
                    Suivez-nous
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              </Reveal>
            )}

            {settings.showFacebook && (
              <Reveal delay={130}>
                <a
                  href={settings.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative flex h-full flex-col items-center overflow-hidden rounded-3xl border border-emerald-100 bg-white p-8 text-center shadow-sm transition-all duration-500 hover:-translate-y-2.5 hover:shadow-2xl hover:shadow-blue-200/60"
                >
                  <div className="relative grid h-24 w-24 place-items-center">
                    <span className="absolute inset-2 rounded-[1.4rem] bg-blue-500/25 ping-ring" />
                    <span className="relative grid h-16 w-16 animate-float-soft anim-delay-1 place-items-center rounded-2xl bg-gradient-to-tr from-blue-500 to-blue-700 text-white shadow-lg shadow-blue-200 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                      <FacebookIcon className="h-8 w-8" />
                    </span>
                  </div>
                  <h3 className="mt-6 font-heading text-xl font-extrabold tracking-tight text-slate-800">Facebook</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-500">Rejoignez notre page Facebook pour suivre nos offres et actualités.</p>
                  <span dir="ltr" className="mt-3 text-sm font-extrabold text-blue-600">{settings.facebookHandle}</span>
                  <span className="btn-shine mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-tr from-blue-500 to-blue-700 px-6 py-2.5 text-sm font-bold text-white transition-transform duration-300 group-hover:scale-105">
                    Notre page Facebook
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              </Reveal>
            )}

            {settings.showMaps && (
              <Reveal delay={260}>
                <a
                  href={mapsLink}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative flex h-full flex-col items-center overflow-hidden rounded-3xl border border-emerald-100 bg-white p-8 text-center shadow-sm transition-all duration-500 hover:-translate-y-2.5 hover:shadow-2xl hover:shadow-emerald-200"
                >
                  <div className="relative grid h-24 w-24 place-items-center">
                    <span className="absolute inset-2 rounded-[1.4rem] bg-emerald-400/25 ping-ring" />
                    <span className="relative grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-300 transition-transform duration-500 group-hover:scale-110">
                      <MapPin className="h-8 w-8 animate-pin" />
                    </span>
                  </div>
                  <h3 className="mt-6 font-heading text-xl font-extrabold tracking-tight text-slate-800">Localisation — Google Maps</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-500">Rendez-nous au cabinet : adresse claire et facile d'accès.</p>
                  <span className="mt-3 text-sm font-extrabold text-emerald-600">{settings.address}</span>
                  <span className="btn-shine mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-500 px-6 py-2.5 text-sm font-bold text-white transition-transform duration-300 group-hover:scale-105">
                    Ouvrir dans Google Maps
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              </Reveal>
            )}
          </div>
        )}

        <Reveal delay={150}>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <button
              onClick={() => setBookingOpen(true)}
              className="btn-shine inline-flex items-center gap-2.5 rounded-full bg-gradient-to-l from-emerald-600 to-teal-500 px-7 py-3.5 text-base font-bold text-white shadow-xl shadow-emerald-200/70 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              Ouvrir la réservation
            </button>

            {settings.showWhatsApp && (
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="btn-shine inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-7 py-3.5 text-base font-bold text-white shadow-xl shadow-green-200/70 transition-all duration-300 hover:scale-105 hover:bg-[#1db954] hover:shadow-2xl"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Écrire sur WhatsApp
              </a>
            )}

            <div className="flex items-center gap-3 rounded-full border border-emerald-100 bg-white px-6 py-3.5 shadow-sm">
              <Clock className="h-5 w-5 shrink-0 text-emerald-500" />
              <p className="text-sm font-bold text-slate-600">{settings.hours}</p>
            </div>
          </div>
        </Reveal>

        {settings.showMaps && (
          <Reveal delay={200}>
            <div className="group relative mt-10 overflow-hidden rounded-[2rem] border-8 border-white shadow-2xl shadow-emerald-200/60 transition-shadow duration-500 hover:shadow-emerald-300/70">
              <iframe
                key={settings.mapsUrl}
                title="Localisation du cabinet sur Google Maps"
                src={mapsEmbed}
                className="h-[380px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-emerald-200/60" />
              <div className="pointer-events-none absolute bottom-5 right-5">
                <a
                  href={mapsLink}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-shine inline-flex items-center gap-2 rounded-full bg-white/90 px-5 py-2.5 text-sm font-bold text-emerald-700 shadow-lg backdrop-blur transition-all duration-300 hover:scale-105 hover:bg-emerald-600 hover:text-white"
                >
                  <MapPin className="h-4 w-4" />
                  Obtenir l'itinéraire
                </a>
              </div>
            </div>
          </Reveal>
        )}

        <Reveal delay={250}>
          <OwnerLink />
        </Reveal>
      </div>

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </section>
  );
}

function OwnerLink() {
  const { isOwner, requestPersonalize } = useSite();
  return (
    <div className="mt-10 flex justify-center">
      <button
        onClick={requestPersonalize}
        className="inline-flex items-center gap-2 rounded-full border border-dashed border-emerald-200 bg-white px-5 py-2.5 text-sm font-bold text-emerald-700 transition-all hover:border-solid hover:border-emerald-400 hover:bg-emerald-50 hover:shadow-lg hover:shadow-emerald-100"
      >
        <LockKeyhole className="h-4 w-4" />
        Personnaliser le site
        <span className="text-xs font-medium text-slate-400">
          {isOwner ? "(propriétaire connecté)" : "(accès propriétaire)"}
        </span>
      </button>
    </div>
  );
}
