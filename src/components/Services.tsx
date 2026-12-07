import { Activity, Baby, Gem, Smile, Sparkles, Sprout } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const SERVICES = [
  {
    icon: Sparkles,
    title: "Blanchiment des dents",
    desc: "Retrouvez l'éclat de votre sourire avec des techniques de blanchiment sûres et efficaces, visibles dès la première séance.",
    img: "https://images.pexels.com/photos/6627575/pexels-photo-6627575.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Dentiste présentant une nuancier de teintes pour le blanchiment",
  },
  {
    icon: Smile,
    title: "Orthodontie",
    desc: "Des gouttières et appareils modernes pour aligner vos dents en toute discrétion, adaptés aux adultes comme aux adolescents.",
    img: "https://images.pexels.com/photos/6528907/pexels-photo-6528907.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Dentiste soignant des dents avec des bagues d'orthodontie",
  },
  {
    icon: Sprout,
    title: "Implants dentaires",
    desc: "Remplacez les dents absentes par des implants titane durables qui reproduisent parfaitement les dents naturelles.",
    img: "https://images.pexels.com/photos/6502305/pexels-photo-6502305.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Modèle détaillé d'un implant dentaire",
  },
  {
    icon: Baby,
    title: "Dentisterie pédiatrique",
    desc: "Des soins doux et ludiques pour les enfants, sans peur ni stress, afin de leur offrir un premier rendez-vous mémorable.",
    img: "https://images.pexels.com/photos/8260438/pexels-photo-8260438.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Enfant souriant assis dans le fauteuil dentaire",
  },
  {
    icon: Activity,
    title: "Traitement canalaire",
    desc: "Un traitement de canal précis sous microscope pour soulager la douleur et préserver votre dent naturelle le plus longtemps possible.",
    img: "https://images.pexels.com/photos/6529110/pexels-photo-6529110.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Procédure dentaire sous lampe de polymérisation",
  },
  {
    icon: Gem,
    title: "Prothèses & esthétique",
    desc: "Facettes, céramiques et sourire Hollywood conçus sur mesure pour sublimer les traits de votre visage en toute confiance.",
    img: "https://images.pexels.com/photos/6627571/pexels-photo-6627571.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Pose d'une facette dentaire sur une patiente",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-20 lg:py-28">
      {/* Décor de fond */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-0 top-24 h-72 w-72 rounded-full bg-emerald-50 blur-3xl" />
        <div className="absolute bottom-10 right-0 h-80 w-80 rounded-full bg-teal-50/80 blur-3xl" />
        <div className="absolute right-10 top-16 h-40 w-40 bg-dots opacity-60" />
      </div>

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          badge="Nos services"
          title="Tout ce dont votre sourire a besoin, sous un même toit"
          desc="Une gamme complète de soins dentaires et esthétiques, avec les technologies les plus récentes et les plus hauts standards de qualité et de sécurité."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 120}>
              <article className="group relative h-full overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-emerald-300 hover:shadow-2xl hover:shadow-emerald-100">
                {/* Photo du service */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={service.img}
                    alt={service.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/35 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 font-heading text-xs font-extrabold text-emerald-700 shadow-sm backdrop-blur">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="absolute bottom-4 right-4 grid h-11 w-11 place-items-center rounded-xl bg-white/90 text-emerald-600 shadow-lg backdrop-blur transition-all duration-500 group-hover:rotate-6 group-hover:bg-emerald-500 group-hover:text-white">
                    <service.icon className="h-5 w-5" />
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="font-heading text-lg font-extrabold tracking-tight text-slate-800">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-7 text-slate-500">{service.desc}</p>

                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-emerald-600 transition-all duration-300 group-hover:gap-3.5">
                    En savoir plus
                    <span className="h-px w-6 rounded-full bg-emerald-400 transition-all duration-300 group-hover:w-9" />
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
