import { PrismaClient, UserRole, EntityStatus, GroupStatus, LessonType, LessonStatus, PaymentMethod, PaymentStatus, CreditTransactionType } from "@prisma/client";

const prisma = new PrismaClient();
const firstNames = ["Алина", "Максим", "София", "Артём", "Ева", "Даниил", "Полина", "Михаил", "Анна", "Лев", "Вера", "Илья", "Мария"];
const lastNames = ["Орлова", "Соколов", "Белова", "Волков", "Попова", "Козлов", "Миронова", "Лебедев"];

async function main() {
  await prisma.makeup.deleteMany();
  await prisma.lessonCreditTransaction.deleteMany();
  await prisma.paymentPackage.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.attendance.deleteMany();
  await prisma.homework.deleteMany();
  await prisma.lesson.deleteMany();
  await prisma.recurringSchedule.deleteMany();
  await prisma.groupStudent.deleteMany();
  await prisma.student.deleteMany();
  await prisma.group.deleteMany();
  await prisma.classroom.deleteMany();
  await prisma.parent.deleteMany();
  await prisma.teacher.deleteMany();
  await prisma.user.deleteMany();

  const admin = await prisma.user.create({ data: { email: "admin@example.test", passwordHash: "DEMO_ONLY_NOT_A_REAL_HASH", role: UserRole.ADMIN } });
  const teacherNames = [["Анна", "Петрова"], ["Ольга", "Морозова"], ["Мария", "Васильева"]];
  const teachers = [];
  for (let i = 0; i < teacherNames.length; i++) {
    const [firstName, lastName] = teacherNames[i];
    teachers.push(await prisma.teacher.create({ data: { firstName, lastName, phone: `+7 900 000 00 0${i + 1}`, status: EntityStatus.ACTIVE, user: { create: { email: `teacher${i + 1}@example.test`, passwordHash: "DEMO_ONLY_NOT_A_REAL_HASH", role: UserRole.TEACHER } } } }));
  }
  const rooms = await Promise.all(["Кабинет 1", "Кабинет 2"].map((name) => prisma.classroom.create({ data: { name, capacity: 10 } })));
  const groupSpecs = [
    ["FF2-A", "Family & Friends 2", "A1", "#6366f1"], ["AS3-B", "Academy Stars 3", "A2", "#f59e0b"],
    ["ES1-A", "English Stars 1", "Starter", "#0ea5e9"], ["PR4-A", "Prepare 4", "B1", "#10b981"], ["TH2-B", "Think 2", "A2+", "#ec4899"],
  ];
  const groups = [];
  for (let i = 0; i < groupSpecs.length; i++) {
    const [name, course, level, color] = groupSpecs[i];
    groups.push(await prisma.group.create({ data: { name, course, level, color, teacherId: teachers[i % teachers.length].id, classroomId: rooms[i % rooms.length].id, status: i === 4 ? GroupStatus.RECRUITING : GroupStatus.ACTIVE, startDate: new Date("2026-08-01") } }));
  }

  for (let i = 0; i < 25; i++) {
    const parent = await prisma.parent.create({ data: { firstName: firstNames[(i + 4) % firstNames.length], lastName: lastNames[i % lastNames.length], phone: `+7 912 555 ${String(i).padStart(2, "0")} ${String(40 + i).padStart(2, "0")}` } });
    const student = await prisma.student.create({ data: { firstName: firstNames[i % firstNames.length], lastName: lastNames[(i + 2) % lastNames.length], englishLevel: groupSpecs[i % groupSpecs.length][2], parentId: parent.id, nextPaymentAt: new Date(2026, 7, 20 + (i % 10)), groups: { create: { groupId: groups[i % groups.length].id } } } });
    if (i < 10) {
      const payment = await prisma.payment.create({ data: { studentId: student.id, amount: 6000 + (i % 3) * 400, paymentDate: new Date(2026, 7, 1 + i), periodStart: new Date(2026, 7, 1), periodEnd: new Date(2026, 7, 31), paymentMethod: PaymentMethod.TRANSFER, status: PaymentStatus.PAID } });
      const pkg = await prisma.paymentPackage.create({ data: { studentId: student.id, paymentId: payment.id, name: "Пакет 8 занятий", totalLessons: 8, price: payment.amount, startDate: payment.paymentDate } });
      await prisma.lessonCreditTransaction.create({ data: { studentId: student.id, paymentPackageId: pkg.id, type: CreditTransactionType.CREDIT, amount: 8, comment: "Начисление при покупке пакета", createdById: admin.id } });
    }
  }

  const now = new Date();
  const monday = new Date(now); monday.setDate(now.getDate() - ((now.getDay() + 6) % 7)); monday.setHours(0, 0, 0, 0);
  for (let day = 0; day < 6; day++) for (let slot = 0; slot < 2; slot++) {
    const date = new Date(monday); date.setDate(monday.getDate() + day);
    await prisma.lesson.create({ data: { groupId: groups[(day + slot) % groups.length].id, teacherId: teachers[(day + slot) % teachers.length].id, classroomId: rooms[slot].id, date, startTime: slot === 0 ? "16:00" : "17:30", endTime: slot === 0 ? "17:00" : "18:30", type: LessonType.OFFLINE, status: day < ((now.getDay() + 6) % 7) ? LessonStatus.COMPLETED : LessonStatus.SCHEDULED } });
  }
  console.log("Demo data created: 3 teachers, 5 groups, 25 students and lessons for the current week.");
}

main().catch((error) => { console.error(error); process.exit(1); }).finally(async () => prisma.$disconnect());
