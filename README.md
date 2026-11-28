# site-backend

API визитки: Fastify 5 + TypeScript. Базы данных нет — контент лежит в JSON.
Фронтенд живёт в отдельном репозитории: https://github.com/BaltakMaksim/site-front

## Эндпоинты

| Метод | Путь | Назначение |
| --- | --- | --- |
| `GET` | `/api/health` | Проверка живости: статус, uptime, время |
| `GET` | `/api/content` | Контент визитки из `data/content.json` |

## Локальный запуск

```bash
npm install
npm run dev
```

Сервер: http://127.0.0.1:3002

Переменные окружения (необязательно, см. `.env.example`):

| Переменная | По умолчанию | Назначение |
| --- | --- | --- |
| `PORT` | `3002` | Порт |
| `HOST` | `127.0.0.1` | Интерфейс. В Docker задаётся `0.0.0.0` |

## Docker

Образ собирается автономно:

```bash
docker build -t site-backend .
docker run -p 3002:3002 -v "$PWD/data:/app/data:ro" site-backend
```

Но обычно бэкенд поднимается вместе с фронтендом из репозитория `site-front`:

```bash
cd ../frontend
docker compose up -d --build
```

Там `docker-compose.yml` описывает оба сервиса, а бэкенд собирается из `../backend`.

## Контент

`data/content.json` — единственный источник данных для визитки. Формат:

```jsonc
{
  "profile": { "name", "role", "tagline", "facts", "links" },
  "skillGroups": [{ "id", "title", "description", "skills" }],
  "projects": [{ "id", "title", "description", "tags", "url", "embed" }],
  "channel": { "title", "description", "url" }
}
```

Файл читается при каждом запросе, поэтому правки подхватываются без перезапуска. В Docker он смонтирован volume только для чтения.

## Скрипты

```bash
npm run dev       # tsx watch
npm run build     # tsc -> dist
npm run start     # node dist/server.js
npm run typecheck # только проверка типов
```

## Дальше

- Админка: `PUT /api/content` с паролем из `.env` и атомарной записью JSON.
- При появлении истории AI-чата или подписчиков — PostgreSQL вместо JSON.