import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, SITE_URL, socialMetadata } from "@/lib/seo";

const TITLE = "Banque de prompts en français : sites de prompts et modèles à copier (2026)";
const DESCRIPTION = "Trouvez une banque de prompts en français : prompts IA classés par catégorie, exemples à copier et liens vers des sites de prompts pour ChatGPT, Claude et d'autres outils.";
const URL = `${SITE_URL}/site-de-prompts`;
export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  ...socialMetadata({ title: TITLE, description: DESCRIPTION, url: URL }),
};

const CATEGORIES = [
  { title: "Rédaction et copywriting", href: "/prompts?category=ecriture", text: "Rédiger, reformuler et améliorer des textes." },
  { title: "Code et développement", href: "/prompts?category=code", text: "Comprendre du code, déboguer et préparer des tests." },
  { title: "Marketing et SEO", href: "/prompts?category=marketing", text: "Préparer des contenus, campagnes et analyses marketing." },
  { title: "Productivité", href: "/prompts?category=productivite", text: "Organiser un projet et clarifier les prochaines étapes." },
  { title: "Business et stratégie", href: "/prompts?category=business", text: "Structurer une idée, un plan ou une étude à vérifier." },
  { title: "Emploi et carrière", href: "/prompts?category=emploi", text: "Adapter un CV et préparer une candidature sans inventer d'expérience." },
  { title: "Images", href: "/prompts?category=image", text: "Créer et affiner des consignes pour la génération visuelle." },
];
const BREADCRUMBS = [{ name: "Accueil", url: SITE_URL }, { name: "Banque de prompts en français", url: URL }];

export default function PromptBankPage() {
  return <article className="mx-auto max-w-4xl">
    <JsonLd data={breadcrumbSchema(BREADCRUMBS)} />
    <Breadcrumbs items={BREADCRUMBS} />
    <p className="mb-3 text-sm text-slate-400">Prompts IA · Ressources en français · 2026</p>
    <h1 className="mb-4 text-4xl font-extrabold leading-tight">Banque de prompts en français : sites de prompts et modèles à copier</h1>
    <p className="mb-8 text-lg text-slate-300">Vous cherchez un site de prompts, des sites de prompts ou un prompt site pour trouver une consigne utile ? Explorez cette banque de prompts en français, classée par usage. Chaque modèle est à adapter à votre objectif et à vérifier avant de publier ou d'agir.</p>
    <section className="mb-10"><h2 className="mb-4 text-2xl font-bold text-white">Prompts classés par catégorie</h2><div className="grid gap-4 sm:grid-cols-2">{CATEGORIES.map((category) => <article key={category.href} className="glass-card p-5"><h3 className="mb-2 text-lg font-bold text-white">{category.title}</h3><p className="mb-4 text-sm text-slate-300">{category.text}</p><Link href={category.href} className="text-brand-300 hover:underline">Voir les prompts {category.title.toLowerCase()} →</Link></article>)}</div></section>
    <section className="mb-10"><h2 className="mb-3 text-2xl font-bold text-white">Comment choisir un site de prompts ?</h2><p className="text-slate-300">Privilégiez les exemples réutilisables, les catégories adaptées à votre besoin et des consignes qui précisent leurs limites. Évitez de coller des données personnelles ou confidentielles. Une réponse générée peut contenir des erreurs : vérifiez les faits et adaptez le résultat à votre contexte.</p></section>
    <div className="glass-card flex flex-wrap gap-3 p-5"><Link href="/prompts" className="btn-primary">Parcourir la communauté de prompts</Link><Link href="/" className="btn-secondary">Explorer l'annuaire IA</Link><Link href="/guides/meilleurs-prompts-claude" className="btn-secondary">Prompts Claude en français</Link></div>
  </article>;
}
