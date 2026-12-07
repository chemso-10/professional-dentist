import { Armchair, ScanLine, ShieldCheck, Stethoscope } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

/**
 * Visite animée du cabinet — cartes interactives au survol.
 */
const ROOMS = [
  {
    icon: Armchair,
    title: "Salle d'accueil",
    desc: "Un accueil chaleureux et un espace d'attente confortable dès votre arrivée.",
    img: "https://images.pexels.com/photos/6193192/pexels-photo-6193192.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Accueil moderne du cabinet dentaire",
  },
  {
    icon: Stethoscope,
    title: "Salle de soins",
    desc: "Fauteuils dernière génération et instruments numériques pour un diagnostic précis et indolore.",
    img: "https://images.pexels.com/photos/3881181/pexels-photo-3881181.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Dentiste examinant une patiente en salle de soins",
  },
  {
    icon: ScanLine,
    title: "Salle de radiologie",
    desc: "Radiologie panoramique numérique à faible dose et diagnostic instantané en haute définition.",
    img: "https://images.pexels.com/photos/6812430/pexels-photo-6812430.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Appareil de radiologie panoramique numérique",
  },
  {
    icon: ShieldCheck,
    title: "Zone de stérilisation",
    desc: "Protocoles de stérilisation stricts et instruments autoclavés pour votre sécurité absolue.",
    img: "https://images.pexels.com/photos/6502543/pexels-photo-6502543.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Instruments dentaires stérilisés et rangés",
  },
];

export default function ClinicTour() {
  return (
    <section id="tour" className="relative overflow-hidden py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-emerald-50/40 to-white" />
        <div className="absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-emerald-100/60 blur-3xl animate-blob" />
        <div className="absolute -right-24 bottom-1/4 h-72 w-72 rounded-full bg-teal-100/50 blur-3xl animate-blob anim-delay-2" />
      </div>

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          badge="Visite animée"
          title="Faites une visite de notre cabinet"
          desc="Parcourez nos salles et découvrez l'environnement moderne dans lequel nous vous accueillons, étape par étape."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ROOMS.map((room, i) => (
            <Reveal key={room.title} delay={(i % 4) * 130}>
              <article className="group relative h-full overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2.5 hover:shadow-2xl hover:shadow-emerald-200/70">
                {/* Image avec zoom et éclat au survol */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={room.img}
                    alt={room.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/50 via-emerald-900/5 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
                  <span className="pointer-events-none absolute inset-y-0 w-1/3 -translate-x-[150%] bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-1000 group-hover:translate-x-[350%]" />
                </div>

                {/* Icône flottante animée */}
                <div className="relative -mt-7 px-5">
                  <span className="relative grid h-14 w-14 animate-float-soft place-items-center rounded-2xl border border-emerald-100 bg-white text-emerald-600 shadow-lg shadow-emerald-200/70 transition-colors duration-500 group-hover:bg-emerald-500 group-hover:text-white">
                    <span className="absolute inset-0 rounded-2xl bg-emerald-400/30 opacity-0 ping-ring group-hover:opacity-100" />
                    <room.icon className="h-7 w-7" />
                  </span>
                </div>

                <div className="p-5 pt-4">
                  <h3 className="font-heading text-lg font-extrabold tracking-tight text-slate-800">
                    {room.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-500">{room.desc}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
