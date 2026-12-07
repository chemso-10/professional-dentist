import { ShieldCheck } from "lucide-react";
import { useSite } from "../context/ChannelNameContext";

/**
 * Nom de la chaîne affiché publiquement, en lecture seule.
 * Sa modification est réservée au propriétaire via « Personnaliser le site ».
 */
export default function ChannelNameDisplay() {
  const { settings } = useSite();
  const name = settings.channelName.trim();

  return (
    <div>
      <h1
        className={`mx-auto max-w-[12ch] break-words font-heading text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:mx-0 lg:max-w-[10ch] lg:text-6xl xl:text-7xl ${
          name
            ? "text-gradient"
            : "inline-block border-b-4 border-dashed border-emerald-300 pb-1 text-slate-300"
        }`}
      >
        {name || "Nom de votre chaîne"}
      </h1>
      <p className="mt-4 flex items-center justify-center gap-1.5 text-xs font-medium text-slate-400 lg:justify-start">
        <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
        Nom modifiable uniquement par le propriétaire du site.
      </p>
    </div>
  );
}
