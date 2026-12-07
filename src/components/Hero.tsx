import { useState } from "react";
import { ArrowRight, CalendarCheck, Sparkles } from "lucide-react";
import InstagramIcon from "./InstagramIcon";
import ToothIcon from "./ToothIcon";
import ChannelNameDisplay from "./ChannelNameDisplay";
import BookingModal from "./BookingModal";
import Reveal, { useCountUp, useInView } from "./Reveal";
import { useSite } from "../context/ChannelNameContext";

function Stat({
  value,
  suffix = "",
  label,
  decimal = false,
}: {
  value: number;
  suffix?: string;
  label: string;
  decimal?: boolean;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  const raw = useCountUp(value, inView);
  const shown = decimal ? (raw / 10).toFixed(1) : raw.toLocaleString("en");

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-emerald-100 bg-white/85 px-3 py-4 text-center shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-100"
    >
      <p className="font-heading text-2xl font-extrabold text-emerald-600 sm:text-3xl">
        {shown}{suffix}
      </p>
      <p className="mt-1 text-xs font-bold text-slate-500">{label}</p>
    </div>
  );
}

export default function Hero() {
  const { settings } = useSite();
  const [bookingOpen, setBookingOpen] = useState(false);
  const displayName = settings.channelName.trim() || "Nom de votre chaîne";
  const heroImage = settings.heroImageUrl || "/images/hero-clean-clinic.png";

  return (
    <>
      <section id="home" className="relative overflow-hidden pb-16 pt-28 lg:pb-24 lg:pt-36">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-emerald-100/70 blur-3xl animate-blob" />
          <div className="absolute -right-24 top-24 h-80 w-80 rounded-full bg-teal-100/60 blur-3xl animate-blob anim-delay-2" />
          <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-emerald-50 blur-3xl" />
          <div className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)]" />
          <ToothIcon className="absolute right-[7%] top-28 h-8 w-8 text-emerald-300 animate-float-soft" />
          <ToothIcon className="absolute left-[6%] top-1/3 h-6 w-6 text-teal-300 animate-float-soft anim-delay-2" />
          <ToothIcon className="absolute left-[44%] top-20 h-5 w-5 text-emerald-200 animate-float-soft anim-delay-4" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14 lg:px-8">
          <Reveal delay={150} className="order-1 relative lg:order-2">
            <div className="pointer-events-none absolute -inset-8 -z-10">
              <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-emerald-100/80 blur-2xl animate-blob" />
              <div className="absolute bottom-0 left-0 h-56 w-56 rounded-full bg-teal-100/70 blur-2xl animate-blob anim-delay-3" />
            </div>
            <div className="relative mx-auto max-w-md sm:max-w-xl lg:max-w-none">
              <div className="relative overflow-hidden rounded-[2.5rem] border-8 border-white shadow-2xl shadow-emerald-200/70">
                <img
                  src={heroImage}
                  alt={`Photo d'accueil du cabinet ${displayName}`}
                  className="aspect-[4/5] w-full object-cover object-center"
                  loading="eager"
                />
              </div>
            </div>
          </Reveal>

          <div className="order-2 text-center lg:order-1 lg:text-left">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-sm font-bold text-emerald-700">
                <Sparkles className="h-4 w-4" />
                Cabinet dentaire complet — Dentiste
              </span>
            </Reveal>

            <Reveal delay={100} className="mt-5">
              <ChannelNameDisplay />
            </Reveal>

            <Reveal delay={180}>
              <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-slate-500 sm:text-lg lg:mx-0">
                Découvrez un accueil professionnel et un environnement conçu pour
                mettre vos patients en confiance dès les premières secondes.
                Soins de qualité, technologies modernes et expérience humaine dans
                un cabinet élégant.
              </p>
            </Reveal>

            <Reveal delay={260}>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                <button
                  onClick={() => setBookingOpen(true)}
                  className="btn-shine group inline-flex items-center gap-2 rounded-full bg-gradient-to-l from-emerald-600 to-teal-500 px-7 py-3.5 text-base font-bold text-white shadow-xl shadow-emerald-300/60 transition-all duration-300 hover:scale-[1.04] hover:shadow-2xl hover:shadow-emerald-400/50"
                >
                  <CalendarCheck className="h-5 w-5 transition-transform duration-300 group-hover:-rotate-12" />
                  Prendre rendez-vous
                </button>

                {settings.showInstagram && (
                  <a
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full border-2 border-emerald-200 bg-white px-6 py-3 text-base font-bold text-emerald-700 transition-all duration-300 hover:border-emerald-500 hover:bg-emerald-500 hover:text-white hover:shadow-lg hover:shadow-emerald-300"
                  >
                    <InstagramIcon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                    Suivre sur Instagram
                  </a>
                )}

                <a
                  href="#services"
                  className="group inline-flex items-center gap-2 px-2 py-3 text-base font-bold text-emerald-700 transition-colors hover:text-emerald-500"
                >
                  Découvrir nos services
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={380}>
              <div className="mx-auto mt-10 grid max-w-lg grid-cols-3 gap-4 lg:mx-0">
                <Stat value={12} suffix="+" label="années d'expérience" />
                <Stat value={8500} suffix="+" label="sourires satisfaits" />
                <Stat value={49} decimal label="note des patients" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  );
}
