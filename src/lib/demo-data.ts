export type LessonCard = {
  id: string; time: string; course: string; group: string; teacher: string;
  room: string; color: "violet" | "blue" | "amber" | "emerald";
};

export const dashboardStats = [
  { label: "Занятий сегодня", value: "8", note: "3 уже проведено", tone: "violet" },
  { label: "Всего учеников", value: "54", note: "+4 за этот месяц", tone: "blue" },
  { label: "Активных групп", value: "9", note: "2 группы в наборе", tone: "emerald" },
  { label: "Ожидается в августе", value: "120 000 ₽", note: "Получено 78%", tone: "amber" },
];

export const todayLessons: LessonCard[] = [
  { id: "1", time: "10:00–11:00", course: "English Stars 1", group: "ES1-A", teacher: "Ольга", room: "Каб. 2", color: "blue" },
  { id: "2", time: "14:30–15:30", course: "Academy Stars 3", group: "AS3-B", teacher: "Мария", room: "Онлайн", color: "amber" },
  { id: "3", time: "16:00–17:00", course: "Family & Friends 2", group: "FF2-A", teacher: "Анна", room: "Каб. 1", color: "violet" },
  { id: "4", time: "17:30–18:30", course: "Prepare 4", group: "PR4-A", teacher: "Анна", room: "Каб. 1", color: "emerald" },
];

export const attentionItems = [
  { count: 3, label: "просроченные оплаты", color: "red" },
  { count: 5, label: "оплат ожидаются на неделе", color: "amber" },
  { count: 5, label: "учеников — заканчиваются занятия", color: "violet" },
];
