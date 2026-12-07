import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { useSite } from "../context/ChannelNameContext";

/**
 * Galerie dynamique du cabinet.
 * Les images sont totalement gérées depuis « Personnaliser le site ».
 */
export default function CustomGallery() {
  const { settings } = useSite();
  const images = settings.galleryImages
    .map((img) => img.trim())
    .filter(Boolean);

  if (!images.length) return null;

  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-emerald-50/35 to-white" />
        <div className="absolute left-8 top-8 h-44 w-44 rounded-full bg-emerald-100/60 blur-3xl" />
        <div className="absolute bottom-8 right-8 h-44 w-44 rounded-full bg-teal-100/50 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          badge="Photos du cabinet"
          title="Découvrez quelques images de notre univers"
          desc="Cette galerie est entièrement personnalisable depuis l'espace propriétaire : ajout, suppression et remplacement de photos."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((img, i) => (
            <Reveal key={`${img}-${i}`} delay={(i % 3) * 100}>
              <div className="group overflow-hidden rounded-[2rem] border border-emerald-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-100">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={img}
                    alt={`Photo ${i + 1} du cabinet dentaire`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/25 via-transparent to-transparent" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
