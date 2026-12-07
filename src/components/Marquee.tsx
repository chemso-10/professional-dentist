import ToothIcon from "./ToothIcon";

const ITEMS = [
  "Blanchiment des dents",
  "Orthodontie",
  "Implants dentaires",
  "Sourire Hollywood",
  "Traitement canalaire",
  "Dentisterie pédiatrique",
  "Détartrage & polissage",
  "Composites esthétiques",
  "Couronnes céramiques",
  "Bilan bucco-dentaire",
];

/** Bandeau défilant des services du cabinet — défile en continu */
export default function Marquee() {
  const row = [...ITEMS, ...ITEMS];

  return (
    <div className="relative overflow-hidden border-y border-emerald-100 bg-gradient-to-r from-emerald-50/80 via-white to-emerald-50/80 py-4">
      <div className="flex w-max animate-marquee gap-10">
        {row.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-3 whitespace-nowrap text-sm font-extrabold tracking-wide text-emerald-700/80"
          >
            <ToothIcon className="h-4 w-4 text-emerald-400" />
            {item}
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent" />
    </div>
  );
}
