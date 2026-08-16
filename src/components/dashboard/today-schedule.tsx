import { Clock3, MapPin } from "lucide-react";
import { todayLessons } from "@/lib/demo-data";

const colors = { violet: "border-indigo-500 bg-indigo-50", blue: "border-sky-500 bg-sky-50", amber: "border-amber-500 bg-amber-50", emerald: "border-emerald-500 bg-emerald-50" };

export function TodaySchedule() {
  return <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/40"><div className="mb-5 flex items-center justify-between"><div><h2 className="font-bold">Расписание на сегодня</h2><p className="mt-1 text-sm text-slate-400">Воскресенье, 16 августа</p></div><button className="text-sm font-semibold text-indigo-600">Весь календарь</button></div><div className="space-y-3">{todayLessons.map((lesson) => <button key={lesson.id} className={`flex w-full items-center gap-4 rounded-xl border-l-4 p-4 text-left transition hover:brightness-95 ${colors[lesson.color]}`}><div className="w-24 shrink-0 text-sm font-bold">{lesson.time}</div><div className="min-w-0 flex-1"><p className="truncate font-semibold">{lesson.course}</p><p className="mt-1 text-sm text-slate-500">{lesson.group} · {lesson.teacher}</p></div><div className="hidden items-center gap-1 text-xs text-slate-500 sm:flex"><MapPin size={14} />{lesson.room}</div><Clock3 className="text-slate-400 sm:hidden" size={17} /></button>)}</div></section>;
}
