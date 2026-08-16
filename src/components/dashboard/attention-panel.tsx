import { AlertCircle, ArrowRight } from "lucide-react";
import { attentionItems } from "@/lib/demo-data";

const colors: Record<string, string> = { red: "bg-rose-50 text-rose-600", amber: "bg-amber-50 text-amber-600", violet: "bg-indigo-50 text-indigo-600" };
export function AttentionPanel() {
  return <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/40"><div className="mb-5 flex items-center gap-2"><AlertCircle className="text-amber-500" size={20} /><h2 className="font-bold">Требуют внимания</h2></div><div className="space-y-3">{attentionItems.map((item) => <button key={item.label} className="flex w-full items-center gap-3 rounded-xl border border-slate-100 p-3 text-left hover:bg-slate-50"><span className={`grid size-9 place-items-center rounded-lg font-bold ${colors[item.color]}`}>{item.count}</span><span className="flex-1 text-sm text-slate-600">{item.label}</span><ArrowRight size={16} className="text-slate-300" /></button>)}</div><div className="mt-5 rounded-xl bg-slate-50 p-4"><div className="flex justify-between text-sm"><span className="text-slate-500">Средняя посещаемость</span><strong>91%</strong></div><div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200"><div className="h-full w-[91%] rounded-full bg-emerald-500" /></div></div></section>;
}
