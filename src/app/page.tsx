import { Plus } from "lucide-react";
import { AttentionPanel } from "@/components/dashboard/attention-panel";
import { StatCard } from "@/components/dashboard/stat-card";
import { TodaySchedule } from "@/components/dashboard/today-schedule";
import { Header } from "@/components/layout/header";
import { Sidebar } from "@/components/layout/sidebar";
import { dashboardStats } from "@/lib/demo-data";

export default function Home() {
  return <div className="flex min-h-screen"><Sidebar /><div className="min-w-0 flex-1"><Header /><main className="mx-auto max-w-[1440px] p-4 sm:p-7"><div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-sm font-medium text-indigo-600">Панель администратора</p><h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">Добрый день, Елена!</h1><p className="mt-2 text-sm text-slate-500">Вот что происходит в школе сегодня.</p></div><button className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700"><Plus size={18} />Новое занятие</button></div><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{dashboardStats.map((stat) => <StatCard key={stat.label} {...stat} />)}</div><div className="mt-5 grid items-start gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(300px,0.8fr)]"><TodaySchedule /><AttentionPanel /></div></main></div></div>;
}
