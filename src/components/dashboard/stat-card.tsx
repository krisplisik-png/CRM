import { ArrowUpRight } from "lucide-react";

const accents: Record<string, string> = { violet: "bg-indigo-50 text-indigo-700", blue: "bg-sky-50 text-sky-700", emerald: "bg-emerald-50 text-emerald-700", amber: "bg-amber-50 text-amber-700" };

export function StatCard({ label, value, note, tone }: { label: string; value: string; note: string; tone: string }) {
  return <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/40"><div className="flex items-start justify-between"><p className="text-sm text-slate-500">{label}</p><span className={`rounded-lg p-1.5 ${accents[tone]}`}><ArrowUpRight size={16} /></span></div><p className="mt-3 text-2xl font-bold tracking-tight">{value}</p><p className="mt-2 text-xs text-slate-400">{note}</p></article>;
}
