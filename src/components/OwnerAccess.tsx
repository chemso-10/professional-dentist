import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  AtSign,
  Check,
  Clock,
  Copy,
  Eye,
  EyeOff,
  ImageIcon,
  Link2,
  LockKeyhole,
  LogOut,
  MapPin,
  Phone,
  Plus,
  RotateCcw,
  Save,
  Settings2,
  ShieldCheck,
  Trash2,
  Type,
  X,
} from "lucide-react";
import ToothIcon from "./ToothIcon";
import { useSite } from "../context/ChannelNameContext";
import { DEFAULT_SETTINGS, type SiteSettings } from "../data/site";
import { saveData } from "../data/storage";
import { SETTINGS_STORAGE_KEY } from "../data/site";

/* ---------- Champ de formulaire ---------- */
function Field({
  label,
  icon,
  value,
  onChange,
  placeholder,
  type = "text",
  dir,
}: {
  label: string;
  icon: ReactNode;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  dir?: "ltr";
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-bold text-slate-700">{label}</span>
      <span className="relative block">
        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-emerald-500">
          {icon}
        </span>
        <input
          type={type}
          value={value}
          dir={dir}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-2xl border-2 border-emerald-100 bg-emerald-50/40 py-2.5 pl-11 pr-4 text-sm font-medium text-slate-700 outline-none transition-all placeholder:font-normal placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100"
        />
      </span>
    </label>
  );
}

function ToggleRow({
  label,
  desc,
  checked,
  onToggle,
}: {
  label: string;
  desc: string;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-emerald-100 bg-white px-4 py-3">
      <div>
        <p className="text-sm font-bold text-slate-700">{label}</p>
        <p className="mt-1 text-xs text-slate-400">{desc}</p>
      </div>
      <button
        type="button"
        onClick={onToggle}
        className={`relative h-8 w-14 rounded-full transition-all ${checked ? "bg-emerald-500" : "bg-slate-200"}`}
        aria-pressed={checked}
      >
        <span className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-all ${checked ? "right-1" : "right-7"}`} />
      </button>
    </div>
  );
}

export default function OwnerAccess() {
  const {
    settings,
    updateSettings,
    resetSettings,
    isOwner,
    login,
    logout,
    changeOwnerPassword,
    resetOwnerPassword,
    authOpen,
    personalizeOpen,
    closeAuth,
    closePersonalize,
  } = useSite();

  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(false);
  const [draft, setDraft] = useState<SiteSettings>(settings);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [newOwnerPassword, setNewOwnerPassword] = useState("");
  const [confirmOwnerPassword, setConfirmOwnerPassword] = useState("");
  const [passwordSaved, setPasswordSaved] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const passwordRef = useRef<HTMLInputElement>(null);

  /* Réinitialise le brouillon à chaque ouverture du panneau */
  useEffect(() => {
    if (personalizeOpen) {
      setDraft(settings);
      setSaved(false);
    }
    // On recharge le brouillon uniquement à l'ouverture du panneau.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [personalizeOpen]);

  /* Focus sur le mot de passe à l'ouverture de la connexion */
  useEffect(() => {
    if (authOpen) {
      setPassword("");
      setError("");
      setShowPassword(false);
      requestAnimationFrame(() => passwordRef.current?.focus());
    }
  }, [authOpen]);

  /* Verrouille le défilement et gère la touche Échap */
  useEffect(() => {
    if (!authOpen && !personalizeOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (personalizeOpen) closePersonalize();
      else closeAuth();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [authOpen, personalizeOpen, closeAuth, closePersonalize]);

  const handleLogin = async (event: FormEvent) => {
    event.preventDefault();
    if (!password || checking) return;
    setChecking(true);
    setError("");
    const ok = await login(password);
    setChecking(false);
    if (!ok) {
      setError("Mot de passe incorrect. Cet espace est réservé au propriétaire.");
      setPassword("");
      passwordRef.current?.focus();
    }
  };

  const handleSave = (event: FormEvent) => {
    event.preventDefault();
    // Sauvegarde immédiate dans les trois couches
    saveData(SETTINGS_STORAGE_KEY, draft);
    updateSettings(draft);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 3000);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      /* Clipboard non disponible */
    }
  };

  const handleReset = () => {
    if (
      window.confirm(
        "Réinitialiser tous les réglages aux valeurs par défaut ? Le nom de la chaîne sera vidé."
      )
    ) {
      resetSettings();
      setDraft({ ...DEFAULT_SETTINGS, galleryImages: [...DEFAULT_SETTINGS.galleryImages] });
      setSaved(false);
    }
  };

  const handlePasswordChange = async () => {
    setPasswordError("");
    if (newOwnerPassword.trim().length < 6) {
      setPasswordError("Le nouveau mot de passe doit contenir au moins 6 caractères.");
      return;
    }
    if (newOwnerPassword !== confirmOwnerPassword) {
      setPasswordError("La confirmation du mot de passe ne correspond pas.");
      return;
    }
    await changeOwnerPassword(newOwnerPassword.trim());
    setNewOwnerPassword("");
    setConfirmOwnerPassword("");
    setPasswordSaved(true);
    window.setTimeout(() => setPasswordSaved(false), 2600);
  };

  const handlePasswordReset = () => {
    if (window.confirm("Restaurer le mot de passe propriétaire par défaut (Dentiste2026!) ?")) {
      resetOwnerPassword();
      setNewOwnerPassword("");
      setConfirmOwnerPassword("");
      setPasswordError("");
      setPasswordSaved(true);
      window.setTimeout(() => setPasswordSaved(false), 2600);
    }
  };

  const patch = (key: keyof SiteSettings) => (value: string) =>
    setDraft((prev) => ({ ...prev, [key]: value }));

  const toggleSetting = (
    key: "showInstagram" | "showFacebook" | "showWhatsApp" | "showMaps"
  ) => {
    setDraft((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const updateGalleryImage = (index: number, value: string) => {
    setDraft((prev) => ({
      ...prev,
      galleryImages: prev.galleryImages.map((img, i) => (i === index ? value : img)),
    }));
  };

  const addGalleryImage = () => {
    setDraft((prev) => ({
      ...prev,
      galleryImages: [...prev.galleryImages, ""],
    }));
  };

  const removeGalleryImage = (index: number) => {
    setDraft((prev) => ({
      ...prev,
      galleryImages: prev.galleryImages.filter((_, i) => i !== index),
    }));
  };

  return (
    <>
      {/* ---------- Fenêtre de connexion propriétaire ---------- */}
      {authOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="owner-auth-title"
        >
          <div
            className="absolute inset-0 bg-slate-900/55 backdrop-blur-sm"
            onClick={closeAuth}
          />
          <div className="animate-lightbox relative w-full max-w-md overflow-hidden rounded-[2rem] border border-emerald-100 bg-white shadow-2xl shadow-emerald-900/20">
            <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-emerald-100/70 blur-3xl" />
            <button
              onClick={closeAuth}
              aria-label="Fermer"
              className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-xl border border-emerald-100 text-slate-400 transition-all hover:bg-emerald-50 hover:text-emerald-600"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative p-8">
              <div className="flex flex-col items-center text-center">
                <span className="relative grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-300">
                  <LockKeyhole className="h-7 w-7" />
                  <span className="absolute inset-0 rounded-2xl bg-emerald-400/30 ping-ring" />
                </span>
                <h2
                  id="owner-auth-title"
                  className="mt-5 font-heading text-2xl font-extrabold tracking-tight text-slate-800"
                >
                  Espace propriétaire
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  « Personnaliser le site » est réservé au propriétaire.
                  Entrez le mot de passe pour continuer.
                </p>
              </div>

              <form onSubmit={handleLogin} className="mt-6 space-y-4">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-bold text-slate-700">
                    Mot de passe propriétaire
                  </span>
                  <span className="relative block">
                    <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-emerald-500">
                      <LockKeyhole className="h-[18px] w-[18px]" />
                    </span>
                    <input
                      ref={passwordRef}
                      type={showPassword ? "text" : "password"}
                      value={password}
                      autoComplete="current-password"
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setError("");
                      }}
                      placeholder="Votre mot de passe"
                      className="w-full rounded-2xl border-2 border-emerald-100 bg-emerald-50/40 py-3 pl-11 pr-12 text-sm font-medium text-slate-700 outline-none transition-all placeholder:font-normal placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 transition-colors hover:text-emerald-600"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </span>
                </label>

                {error && (
                  <p
                    role="alert"
                    className="rounded-2xl border border-rose-100 bg-rose-50 px-4 py-2.5 text-sm font-bold text-rose-600"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={!password || checking}
                  className="btn-shine flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-emerald-600 to-teal-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-200 transition-all hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
                >
                  <ShieldCheck className="h-4 w-4" />
                  {checking ? "Vérification…" : "Accéder à la personnalisation"}
                </button>
              </form>

              <p className="mt-5 text-center text-xs leading-5 text-slate-400">
                Les visiteurs du site n'ont aucun accès aux réglages.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ---------- Panneau de personnalisation (propriétaire connecté) ---------- */}
      {personalizeOpen && isOwner && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="personalize-title"
        >
          <div
            className="absolute inset-0 bg-slate-900/55 backdrop-blur-sm"
            onClick={closePersonalize}
          />
          <div className="animate-lightbox relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-[2rem] border border-emerald-100 bg-white shadow-2xl shadow-emerald-900/20">
            {/* En-tête */}
            <div className="relative flex items-center justify-between gap-4 border-b border-emerald-100 bg-gradient-to-r from-emerald-50/80 via-white to-teal-50/60 px-6 py-5">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-200">
                  <Settings2 className="h-5 w-5" />
                </span>
                <div>
                  <h2
                    id="personalize-title"
                    className="font-heading text-lg font-extrabold tracking-tight text-slate-800"
                  >
                    Personnaliser le site
                  </h2>
                  <p className="flex items-center gap-1.5 text-xs font-bold text-emerald-600">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Connecté en tant que propriétaire
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={logout}
                  title="Se déconnecter"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-100 px-3 py-2 text-xs font-bold text-slate-500 transition-all hover:border-rose-200 hover:bg-rose-50 hover:text-rose-500"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Quitter</span>
                </button>
                <button
                  onClick={closePersonalize}
                  aria-label="Fermer"
                  className="grid h-9 w-9 place-items-center rounded-xl border border-emerald-100 text-slate-400 transition-all hover:bg-emerald-50 hover:text-emerald-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Formulaire */}
            <form
              onSubmit={handleSave}
              className="flex-1 space-y-6 overflow-y-auto px-6 py-6"
            >
              <section className="space-y-4">
                <h3 className="flex items-center gap-2 font-heading text-sm font-extrabold uppercase tracking-wider text-emerald-700">
                  <Type className="h-4 w-4" />
                  Identité
                </h3>
                <Field
                  label="Nom de la chaîne"
                  icon={<ToothIcon className="h-[18px] w-[18px]" />}
                  value={draft.channelName}
                  onChange={patch("channelName")}
                  placeholder="Ex. : Cabinet Sourire"
                />
                <p className="-mt-2 text-xs text-slate-400">
                  Laissez vide pour afficher « Nom de votre chaîne ». Ce nom
                  apparaît dans l'accueil, l'en-tête, le pied de page et
                  l'onglet du navigateur.
                </p>
                <Field
                  label="Image principale de l'accueil"
                  icon={<ImageIcon className="h-[18px] w-[18px]" />}
                  value={draft.heroImageUrl}
                  onChange={patch("heroImageUrl")}
                  placeholder="/images/hero-reception-clean.png ou https://..."
                  type="url"
                  dir="ltr"
                />
                <p className="-mt-2 text-xs text-slate-400">
                  Collez ici le lien de votre propre photo du cabinet pour
                  remplacer l'image d'accueil.
                </p>
              </section>

              <section className="space-y-4 border-t border-emerald-50 pt-6">
                <h3 className="flex items-center gap-2 font-heading text-sm font-extrabold uppercase tracking-wider text-emerald-700">
                  <Link2 className="h-4 w-4" />
                  Liens et contact
                </h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="Lien Instagram"
                    icon={<AtSign className="h-[18px] w-[18px]" />}
                    value={draft.instagramUrl}
                    onChange={patch("instagramUrl")}
                    placeholder="https://www.instagram.com/..."
                    type="url"
                    dir="ltr"
                  />
                  <Field
                    label="Identifiant Instagram"
                    icon={<AtSign className="h-[18px] w-[18px]" />}
                    value={draft.instagramHandle}
                    onChange={patch("instagramHandle")}
                    placeholder="@votre_cabinet"
                    dir="ltr"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="Lien Facebook"
                    icon={<Link2 className="h-[18px] w-[18px]" />}
                    value={draft.facebookUrl}
                    onChange={patch("facebookUrl")}
                    placeholder="https://www.facebook.com/..."
                    type="url"
                    dir="ltr"
                  />
                  <Field
                    label="Nom page Facebook"
                    icon={<Link2 className="h-[18px] w-[18px]" />}
                    value={draft.facebookHandle}
                    onChange={patch("facebookHandle")}
                    placeholder="Votre cabinet"
                    dir="ltr"
                  />
                </div>
                <Field
                  label="Numéro WhatsApp (international, sans + ni espaces)"
                  icon={<Phone className="h-[18px] w-[18px]" />}
                  value={draft.whatsappNumber}
                  onChange={patch("whatsappNumber")}
                  placeholder="213XXXXXXXXX"
                  dir="ltr"
                />
                <Field
                  label="Adresse affichée sur le site"
                  icon={<MapPin className="h-[18px] w-[18px]" />}
                  value={draft.address}
                  onChange={patch("address")}
                  placeholder="23 Rue Didouche Mourad, Alger"
                />
                <Field
                  label="Lien Google Maps du cabinet"
                  icon={<MapPin className="h-[18px] w-[18px]" />}
                  value={draft.mapsUrl}
                  onChange={patch("mapsUrl")}
                  placeholder="https://maps.app.goo.gl/XXXXXXXXX"
                  type="url"
                  dir="ltr"
                />
                <p className="-mt-2 rounded-2xl border border-blue-100 bg-blue-50/60 px-4 py-3 text-xs leading-5 text-blue-800">
                  💡 <strong>Comment obtenir votre lien Maps ?</strong><br />
                  Ouvrez Google Maps → recherchez votre cabinet → appuyez sur <strong>Partager</strong> → copiez le lien → collez-le ici.
                </p>
              </section>

              <section className="space-y-4 border-t border-emerald-50 pt-6">
                <h3 className="flex items-center gap-2 font-heading text-sm font-extrabold uppercase tracking-wider text-emerald-700">
                  <ShieldCheck className="h-4 w-4" />
                  Affichage des moyens de contact
                </h3>
                <ToggleRow
                  label="Instagram"
                  desc="Afficher ou masquer Instagram dans le site."
                  checked={draft.showInstagram}
                  onToggle={() => toggleSetting("showInstagram")}
                />
                <ToggleRow
                  label="Facebook"
                  desc="Afficher ou masquer Facebook dans le site."
                  checked={draft.showFacebook}
                  onToggle={() => toggleSetting("showFacebook")}
                />
                <ToggleRow
                  label="WhatsApp"
                  desc="Afficher ou masquer WhatsApp dans le site."
                  checked={draft.showWhatsApp}
                  onToggle={() => toggleSetting("showWhatsApp")}
                />
                <ToggleRow
                  label="Google Maps"
                  desc="Afficher ou masquer Google Maps dans le site."
                  checked={draft.showMaps}
                  onToggle={() => toggleSetting("showMaps")}
                />
              </section>

              <section className="space-y-4 border-t border-emerald-50 pt-6">
                <h3 className="flex items-center gap-2 font-heading text-sm font-extrabold uppercase tracking-wider text-emerald-700">
                  <ImageIcon className="h-4 w-4" />
                  Galerie photos du cabinet
                </h3>
                <p className="text-xs leading-5 text-slate-500">
                  Ajoutez de nouvelles images, remplacez les anciennes en modifiant leur lien, ou supprimez-les complètement. Les images apparaîtront automatiquement dans la galerie du site.
                </p>
                <div className="space-y-3">
                  {draft.galleryImages.map((img, index) => (
                    <div key={index} className="rounded-2xl border border-emerald-100 bg-white p-4">
                      <div className="flex items-start gap-3">
                        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-emerald-100 text-emerald-600">
                          <ImageIcon className="h-5 w-5" />
                        </div>
                        <div className="flex-1 space-y-3">
                          <Field
                            label={`Image ${index + 1}`}
                            icon={<ImageIcon className="h-[18px] w-[18px]" />}
                            value={img}
                            onChange={(value) => updateGalleryImage(index, value)}
                            placeholder="https://... ou /images/..."
                            type="url"
                            dir="ltr"
                          />
                          {img.trim() && (
                            <img
                              src={img}
                              alt={`Aperçu image ${index + 1}`}
                              className="h-28 w-full rounded-2xl object-cover"
                            />
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeGalleryImage(index)}
                          title="Supprimer l'image"
                          className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-rose-200 bg-rose-50 text-rose-500 transition-all hover:bg-rose-100"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={addGalleryImage}
                  className="inline-flex items-center gap-2 rounded-2xl border-2 border-dashed border-emerald-300 bg-emerald-50 px-4 py-2.5 text-sm font-bold text-emerald-700 transition-all hover:border-emerald-500 hover:bg-emerald-100"
                >
                  <Plus className="h-4 w-4" />
                  Ajouter une nouvelle image
                </button>
              </section>

              <section className="space-y-4 border-t border-emerald-50 pt-6">
                <h3 className="flex items-center gap-2 font-heading text-sm font-extrabold uppercase tracking-wider text-emerald-700">
                  <Clock className="h-4 w-4" />
                  Horaires
                </h3>
                <Field
                  label="Horaires d'ouverture"
                  icon={<Clock className="h-[18px] w-[18px]" />}
                  value={draft.hours}
                  onChange={patch("hours")}
                  placeholder="Lundi — Samedi : 9h00 à 18h00"
                />
              </section>

              <section className="space-y-4 border-t border-emerald-50 pt-6">
                <h3 className="flex items-center gap-2 font-heading text-sm font-extrabold uppercase tracking-wider text-emerald-700">
                  <LockKeyhole className="h-4 w-4" />
                  Sécurité du propriétaire
                </h3>

                <Field
                  label="Nouveau mot de passe"
                  icon={<LockKeyhole className="h-[18px] w-[18px]" />}
                  value={newOwnerPassword}
                  onChange={setNewOwnerPassword}
                  placeholder="Minimum 6 caractères"
                  type="password"
                  dir="ltr"
                />
                <Field
                  label="Confirmer le nouveau mot de passe"
                  icon={<LockKeyhole className="h-[18px] w-[18px]" />}
                  value={confirmOwnerPassword}
                  onChange={setConfirmOwnerPassword}
                  placeholder="Retapez le mot de passe"
                  type="password"
                  dir="ltr"
                />

                {passwordError && (
                  <p className="rounded-2xl border border-rose-100 bg-rose-50 px-4 py-2.5 text-sm font-bold text-rose-600">
                    {passwordError}
                  </p>
                )}

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handlePasswordChange}
                    className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white transition-all hover:scale-[1.02] hover:bg-slate-800"
                  >
                    <Save className="h-4 w-4" />
                    Changer le mot de passe
                  </button>
                  <button
                    type="button"
                    onClick={handlePasswordReset}
                    className="inline-flex items-center gap-2 rounded-2xl border-2 border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-500 transition-all hover:border-amber-200 hover:bg-amber-50 hover:text-amber-600"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Restaurer le mot de passe par défaut
                  </button>
                  {passwordSaved && (
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-600">
                      <Check className="h-4 w-4" />
                      Mot de passe mis à jour
                    </span>
                  )}
                </div>
              </section>

              {/* Bloc info sauvegarde */}
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs leading-5 text-emerald-800 space-y-2">
                <p className="font-bold">💾 Comment garder vos réglages ?</p>
                <p>1. Cliquez sur <strong>Enregistrer</strong> — les données sont sauvegardées dans ce navigateur ET dans le lien du site.</p>
                <p>2. Cliquez sur <strong>Copier le lien</strong> — collez-le quelque part (notes, e-mail) pour retrouver vos réglages même après avoir fermé arena.ai.</p>
                <p>3. La prochaine fois, ouvrez simplement ce lien enregistré et tout sera là.</p>
              </div>
            </form>

            {/* Pied d'actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-emerald-100 bg-white px-6 py-4">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-500 transition-all hover:border-rose-200 hover:bg-rose-50 hover:text-rose-500"
              >
                <RotateCcw className="h-4 w-4" />
                Réinitialiser
              </button>
              <div className="flex flex-wrap items-center gap-3">
                {saved && (
                  <span role="status" className="flex items-center gap-1.5 text-sm font-bold text-emerald-600">
                    <Check className="h-4 w-4" />
                    Enregistré et lien mis à jour !
                  </span>
                )}
                {/* Bouton copier le lien */}
                <button
                  type="button"
                  onClick={handleCopyLink}
                  title="Copier le lien du site avec vos réglages"
                  className="inline-flex items-center gap-2 rounded-2xl border-2 border-emerald-200 bg-white px-4 py-2.5 text-sm font-bold text-emerald-700 transition-all hover:border-emerald-400 hover:bg-emerald-50"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                  {copied ? "Lien copié !" : "Copier le lien"}
                </button>
                {/* Bouton enregistrer */}
                <button
                  type="button"
                  onClick={handleSave}
                  className="btn-shine inline-flex items-center gap-2 rounded-2xl bg-gradient-to-l from-emerald-600 to-teal-500 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-emerald-200 transition-transform hover:scale-105"
                >
                  <Save className="h-4 w-4" />
                  Enregistrer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
