import { dbConnect } from "@/lib/mongodb";
import Prompt from "@/models/Prompt";
import { SEED_PROMPTS } from "@/data/prompts";
import PromptsClient from "@/components/PromptsClient";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import Link from "next/link";
import { breadcrumbSchema, SITE_URL } from "@/lib/seo";

export const metadata = {
  title: "Prompts IA en français : bibliothèque communautaire à copier (2026)",
  description:
    "Trouvez des prompts IA en français, classés par usage : rédaction, CV, marketing, football, images. Une banque de prompts prêts à copier, testés par la communauté PromptForums.",
  alternates: {
    canonical: `${SITE_URL}/prompts`,
  },
};

const BREADCRUMB_ITEMS = [
  { name: "Accueil", url: SITE_URL },
  { name: "Prompts", url: `${SITE_URL}/prompts` },
];

export const dynamic = "force-dynamic";

async function getPrompts() {
  const conn = await dbConnect();
  if (!conn) return SEED_PROMPTS;
  const dbPrompts = await Prompt.find({}).sort({ createdAt: -1 }).lean();
  return dbPrompts.length > 0
    ? JSON.parse(JSON.stringify(dbPrompts))
    : SEED_PROMPTS;
}

export default async function PromptsPage({ searchParams }) {
  const prompts = await getPrompts();
  const initialCategory = searchParams?.category || "all";
  return (
    <div className="flex flex-col gap-4">
      <JsonLd data={breadcrumbSchema(BREADCRUMB_ITEMS)} />
      <Breadcrumbs items={BREADCRUMB_ITEMS} />
      <section className="mx-auto max-w-3xl text-center">
        <h2 className="sr-only">
          Trouver des prompts IA en français dans la bibliothèque PromptForums
        </h2>
        <p className="text-slate-300">
          Cette bibliothèque réunit des prompts IA en français, écrits et testés
          par la communauté. Pour trouver des prompts adaptés à votre usage —
          rédaction, CV et lettre de motivation, marketing, analyse de match,
          génération d&apos;images ou apprentissage — parcourez la banque
          ci-dessous, classée par catégorie : chaque prompt est prêt à copier,
          avec les consignes d&apos;adaptation et les retours des autres
          utilisateurs. Si vous débutez, nos guides{" "}
          <Link
            href="/guides/meilleurs-prompts-chatgpt-2026"
            className="text-brand-300 hover:underline"
          >
            meilleurs prompts ChatGPT
          </Link>{" "}
          et{" "}
          <Link
            href="/guides/meilleurs-prompts-claude"
            className="text-brand-300 hover:underline"
          >
            meilleurs prompts Claude
          </Link>{" "}
          expliquent comment structurer une demande efficace avant de piocher
          dans la collection. Vous pouvez aussi publier vos propres prompts pour
          enrichir la bibliothèque.
        </p>
      </section>
      <PromptsClient prompts={prompts} initialCategory={initialCategory} />
    </div>
  );
}
