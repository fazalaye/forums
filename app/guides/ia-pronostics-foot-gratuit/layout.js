import Link from "next/link";

export default function FootballGuideLayout({ children }) {
  return <>{children}<aside className="mx-auto my-8 max-w-3xl rounded-xl border border-brand-300/30 bg-brand-400/10 p-5 text-slate-200"><h2 className="mb-2 text-xl font-bold text-white">Continuer avec un prompt d'analyse de match</h2><p className="mb-4 text-sm">Retrouvez un modèle à utiliser avec ChatGPT ou Claude, ainsi qu'un guide pour comprendre les limites des algorithmes comme Forebet. Une analyse ne garantit jamais le résultat d'un match.</p><div className="flex flex-wrap gap-3"><Link href="/guides/prompt-analyser-match-chatgpt-claude" className="text-brand-300 hover:underline">Prompt pour analyser un match →</Link><Link href="/guides/forebet-foot-algorithme" className="text-brand-300 hover:underline">Comprendre Forebet foot →</Link><Link href="/prompts" className="text-brand-300 hover:underline">Tous les prompts →</Link></div></aside></>;
}
