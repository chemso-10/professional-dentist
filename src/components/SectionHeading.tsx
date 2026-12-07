import Reveal from "./Reveal";

interface SectionHeadingProps {
  badge: string;
  title: string;
  desc?: string;
}

/** En-tête de section partagé : badge, titre et description */
export default function SectionHeading({ badge, title, desc }: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <Reveal>
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-sm font-bold text-emerald-700">
          {badge}
        </span>
      </Reveal>
      <Reveal delay={100}>
        <h2 className="mt-4 font-heading text-3xl font-extrabold leading-snug tracking-tight text-slate-800 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.35]">
          {title}
        </h2>
      </Reveal>
      {desc && (
        <Reveal delay={200}>
          <p className="mt-4 text-lg leading-8 text-slate-500">{desc}</p>
        </Reveal>
      )}
    </div>
  );
}
