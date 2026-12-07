import { CalendarCheck, HeartHandshake, Microscope, Users } from "lucide-react";
import ToothIcon from "./ToothIcon";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const FEATURES = [
  {
    icon: Microscope,
    title: "Technologies de pointe",
    desc: "Appareils numériques modernes et techniques de soin quasi indolores.",
  },
  {
    icon: Users,
    title: "Équipe expérimentée",
    desc: "Des dentistes passionnés, spécialisés dans la création de sourires.",
  },
  {
    icon: CalendarCheck,
    title: "Horaires flexibles",
    desc: "Prise de rendez-vous simple et ponctualité, sans longue attente.",
  },
  {
    icon: HeartHandshake,
    title: "Suivi personnalisé",
    desc: "Un plan de soin sur mesure et un suivi complet jusqu'à votre entière satisfaction.",
  },
];

export default function WhyUs() {
  return (
    <section id="why" className="relative py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-10 h-72 w-72 rounded-full bg-emerald-50 blur-3xl" />
        <div className="absolute bottom-10 right-5 h-44 w-44 bg-dots opacity-50" />
      </div>

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          badge="Pourquoi nous"
          title="Pourquoi nos patients nous font confiance et reviennent ?"
        />

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Texte & atouts */}
          <div className="order-2 lg:order-1">
            <Reveal>
              <p className="max-w-xl text-lg leading-8 text-slate-500">
                Nous pensons qu'une visite chez le dentiste doit être une
                expérience rassurante. Chaque détail — de notre accueil à nos
                équipements les plus récents — est pensé pour votre confort et
                votre tranquillité d'esprit.
              </p>
            </Reveal>

            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              {FEATURES.map((feature, i) => (
                <Reveal key={feature.title} delay={i * 120}>
                  <div className="group flex h-full gap-4 rounded-3xl border border-transparent p-4 transition-all duration-500 hover:border-emerald-100 hover:bg-white hover:shadow-xl hover:shadow-emerald-100/70">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-emerald-100 text-emerald-600 transition-all duration-500 group-hover:rotate-6 group-hover:bg-emerald-500 group-hover:text-white">
                      <feature.icon className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="font-heading text-base font-extrabold tracking-tight text-slate-800">
                        {feature.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-6 text-slate-500">
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Photo */}
          <Reveal delay={200} className="order-1 lg:order-2">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="pointer-events-none absolute -inset-6 -z-10">
                <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-teal-100/70 blur-2xl animate-blob" />
                <div className="absolute bottom-0 left-0 h-56 w-56 rounded-full bg-emerald-100/80 blur-2xl animate-blob anim-delay-3" />
              </div>

              <div className="relative overflow-hidden rounded-[2.5rem] border-8 border-white shadow-2xl shadow-emerald-200/70">
                <img
                  src="https://images.pexels.com/photos/5355920/pexels-photo-5355920.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                  alt="Intérieur du cabinet dentaire — fauteuil moderne et équipements pointus"
                  loading="lazy"
                  className="h-[400px] w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/25 via-transparent to-transparent" />
              </div>

              {/* Badge d'expérience flottant */}
              <div className="absolute -bottom-7 left-8 animate-float-soft rounded-3xl border border-emerald-100 bg-white/95 px-6 py-4 shadow-xl shadow-emerald-200/70 backdrop-blur">
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-300">
                    <ToothIcon className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="font-heading text-2xl font-extrabold text-emerald-600">+12</p>
                    <p className="text-xs font-bold text-slate-500">années d'expérience</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
