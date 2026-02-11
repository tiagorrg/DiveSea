**Project Setup**

- **Prerequisites:** Node.js (16+) and npm installed.
- **Install:** Запустите установку зависимостей.

```bash
npm install
```

- **Run (dev):** Запускает сервер Vite dev с порта по умолчанию (5173).

```bash
npm run dev
```

- **Build:** Запуск production build.

```bash
npm run build
```

- **Preview:** Локально просмотреть билд.

```bash
npm run preview
```

**Files To Know**

- **Service:** `src/services/nftService.ts`: делает запрос к публичному API CoinGecko (`https://api.coingecko.com/api/v3/nfts/list`) и возвращает массив объектов `{ id, name }`.
- **Hook (infinite):** `src/hooks/useHorizontalScroll.ts`: реализует горизонтальный скрол и поддерживает опцию `infinite` и `duplicates` для бесконечной карусели; используй `getDisplayed(items)` для получения дублированного массива.
- **Main carousel:** `src/components/Main/index.tsx` использует сервис и хук для загрузки имён NFT и рендера карусели.
- **Card:** `src/ui/Card/index.tsx` — принимает `name` и показывает случайное изображение из четырёх (`src/assets/nft1.svg`–`nft4.svg`).

**Behavior notes**

- Карточки используют только поле `name` из ответа API для отображения названия NFT.
- Изображения для карточек случайно выбираются из `src/assets/nft1.svg`–`src/assets/nft4.svg`.
- Бесконечный эффект достигается через дублирование элементов и логику обёртки в `useHorizontalScroll`.

**Troubleshooting**

- Если API возвращает ошибку, компонент `Main` показывает сообщение об ошибке в зоне карусели.
- Для изменения источника API отредактируйте `src/services/nftService.ts`.

**Quick dev checklist**

- Установить зависимости: `npm install`.
- Запустить dev: `npm run dev`.
- Открыть в браузере: http://localhost:5173# Funtech React App

Простой каркас приложения на React + TypeScript + Redux Toolkit + SCSS.

Команды:

```bash
# Установить зависимости
npm install

# Запустить в режиме разработки
npm run dev

# Построить продакшен сборку
npm run build

# Локально просмотреть билд
npm run preview
```

Docker (сборка и запуск):

```bash
# собрать образ
docker build -t funtech-app .

# запустить контейнер
docker run -p 8080:80 funtech-app
```
