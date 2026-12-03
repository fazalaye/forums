import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import { articleSchema, breadcrumbSchema, SITE_URL, socialMetadata } from "@/lib/seo";
import { SEO_LANDING_PAGES, SEO_LANDING_PAGE_BY_SLUG } from "@/data/seoLandingPages";

export function generateStaticParams() {
  return SEO_LANDING_PAGES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const page = SEO_LANDING_PAGE_BY_SLUG[params.slug];
  if (!page) return {};
  const url = `${SITE_URL}/guides/${page.slug}`;
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    ...socialMetadata({ title: page.title, description: page.description, url, type: "article" }),
  };
}

export default function SEOGuidePage({ params }) {
  const page = SEO_LANDING_PAGE_BY_SLUG[params.slug];
  if (!page) notFound();
  const url = `${SITE_URL}/guides/${page.slug}`;
  const breadcrumbs = [
    { name: "Accueil", url: SITE_URL },
    { name: "Guides", url: `${SITE_URL}/guides` },
    { name: page.h1, url },
  ];
  const related = page.related || page.countryLinks || [];
  return (
    <article className="mx-auto max-w-3xl">
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <JsonLd data={articleSchema({ title: page.title, description: page.description, url, datePublished: "2026-12-03", dateModified: "2026-12-03" })} />
      <Breadcrumbs items={breadcrumbs} />
      <p className="mb-3 text-sm text-slate-400">Guide · {page.slug.startsWith("se-former") ? "Formation & carrière" : page.slug.includes("match") || page.slug.includes("forebet") ? "Analyse sportive" : "Prompts & outils"} · 2026</p>
      <h1 className="mb-4 text-4xl font-extrabold leading-tight">{page.h1}</h1>
      <p className="mb-6 text-lg text-slate-300">{page.intro}</p>
      {page.local && <section className="mb-8"><h2 className="mb-3 text-2xl font-bold text-white">Choisir une formation et pratiquer localement</h2><p className="text-slate-300">{page.local}</p></section>}
      <section className="mb-8">
        <h2 className="mb-3 text-2xl font-bold text-white">Prompt prêt à copier</h2>
        <p className="mb-4 text-slate-300">Adaptez les champs entre crochets et vérifiez les informations importantes avant d'utiliser la réponse.</p>
        <pre className="whitespace-pre-wrap rounded-xl border border-white/10 bg-black/30 p-5 font-sans text-sm text-slate-200">{page.prompt}</pre>
      </section>
      {page.disclaimer && <aside className="mb-8 rounded-xl border border-amber-300/30 bg-amber-400/10 p-5 text-sm text-amber-100">Contenu informatif uniquement : aucun outil ne garantit l'issue d'un match. Ce guide n'est pas un conseil de pari ni une promesse de gain.</aside>}
      {related.length > 0 && <section className="mb-8"><h2 className="mb-3 text-2xl font-bold text-white">À lire aussi</h2><ul className="list-disc space-y-2 pl-5 text-brand-300">{related.map((href) => <li key={href}><Link href={href} className="hover:underline">{href.split("/").pop().replaceAll("-", " ")}</Link></li>)}</ul></section>}
      <div className="glass-card flex flex-wrap gap-3 p-5"><Link href="/" className="btn-primary">Explorer les outils IA</Link><Link href="/prompts" className="btn-secondary">Voir les prompts</Link><Link href="/site-de-prompts" className="btn-secondary">Banque de prompts en français</Link></div>
    </article>
  );
}
