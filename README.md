# Lingua CRM

CRM небольшой языковой школы: расписание, посещаемость, домашние задания, ученики и оплаты. Сейчас реализован Этап 1: архитектура данных, demo seed и адаптивный dashboard администратора.

## Запуск

Требуются Node.js 20+ и PostgreSQL 15+.

```bash
npm install
copy .env.example .env
npm run db:generate
npm run db:migrate -- --name init
npm run db:seed
npm run dev
```

Откройте `http://localhost:3000`.

## Проверки

```bash
npm run typecheck
npm run lint
npm run build
```

Секреты и реальные персональные данные не коммитятся. Demo-данные вымышлены, а адреса используют зарезервированный домен `.test`.

Подробная схема решений и дорожная карта находятся в [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).
