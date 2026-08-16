import { Bell, Menu, Search } from "lucide-react";

export function Header() {
  return (
    <header className="flex h-20 items-center gap-4 border-b border-slate-200 bg-white px-4 sm:px-7">
      <button aria-label="Открыть меню" className="rounded-lg p-2 text-slate-500 lg:hidden"><Menu /></button>
      <div className="relative hidden max-w-md flex-1 sm:block">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input aria-label="Глобальный поиск" placeholder="Найти ученика, группу, телефон…" className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100" />
      </div>
      <div className="ml-auto flex items-center gap-3">
        <button aria-label="Уведомления" className="relative rounded-xl border border-slate-200 p-2.5 text-slate-500"><Bell size={19} /><span className="absolute right-2 top-2 size-2 rounded-full bg-rose-500 ring-2 ring-white" /></button>
        <div className="grid size-10 place-items-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700 lg:hidden">ЕК</div>
      </div>
    </header>
  );
}
