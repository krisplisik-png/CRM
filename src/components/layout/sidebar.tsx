import { BookOpen, CalendarDays, ClipboardCheck, CreditCard, GraduationCap, House, LayoutGrid, Settings, Users, UsersRound } from "lucide-react";

const navigation = [
  { label: "Главная", icon: House, active: true },
  { label: "Календарь", icon: CalendarDays },
  { label: "Расписание", icon: LayoutGrid },
  { label: "Ученики", icon: GraduationCap },
  { label: "Группы", icon: UsersRound },
  { label: "Журнал", icon: ClipboardCheck },
  { label: "Домашние задания", icon: BookOpen },
  { label: "Оплаты", icon: CreditCard },
  { label: "Учителя", icon: Users },
  { label: "Родители", icon: UsersRound },
];

export function Sidebar() {
  return (
    <aside className="hidden h-screen w-[248px] shrink-0 border-r border-slate-200 bg-white px-4 py-6 lg:flex lg:flex-col">
      <div className="mb-8 flex items-center gap-3 px-2">
        <div className="grid size-10 place-items-center rounded-xl bg-indigo-600 text-white"><BookOpen size={21} /></div>
        <div><p className="font-bold leading-tight">Lingua CRM</p><p className="text-xs text-slate-400">Языковая школа</p></div>
      </div>
      <nav className="space-y-1">
        {navigation.map(({ label, icon: Icon, active }) => (
          <button key={label} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${active ? "bg-indigo-50 font-semibold text-indigo-700" : "text-slate-600 hover:bg-slate-50"}`}>
            <Icon size={19} strokeWidth={active ? 2.2 : 1.8} />{label}
          </button>
        ))}
      </nav>
      <button className="mt-auto flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-500 hover:bg-slate-50"><Settings size={19} />Настройки</button>
      <div className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-5">
        <div className="grid size-9 place-items-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">ЕК</div>
        <div className="min-w-0"><p className="truncate text-sm font-semibold">Елена Крылова</p><p className="text-xs text-slate-400">Администратор</p></div>
      </div>
    </aside>
  );
}
