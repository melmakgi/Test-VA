# Требования к разработчику
- [node](http://nodejs.org/) and [git](https://git-scm.com/) – среда разработки проекта
- [Vite](https://vitejs.dev/) – знаком с возможностями Vite
- [Vue3](https://v3.vuejs.org/) – знакомство с базовым синтаксисом Vue
- [TypeScript](https://www.typescriptlang.org/) – знание базового синтаксиса `TypeScript`
- [Es6+](http://es6.ruanyifeng.com/) – знаком с базовым синтаксисом es6
- [Vue-Router-Next](https://next.router.vuejs.org/) – основы использования vue-router
- [Element-Plus](https://element-plus.org/) – базовые навыки использования Element-Plus
- [Mock.js](https://github.com/nuysoft/Mock) – базовый синтаксис mockjs

## Cтек технологий
- [pnpm (Performance Node Package Manager)](https://pnpm.io) — это альтернативный менеджер пакетов для JavaScript, который работает быстрее и эффективнее, чем npm и Yarn, благодаря уникальному подходу к хранению зависимостей. pnpm – это современный, быстрый и эффективный менеджер пакетов, который решает основные проблемы npm и Yarn через инновационный подход к хранению зависимостей. Он особенно полезен для крупных проектов, monorepo и ситуаций, где важны производительность и эффективное использование дискового пространства
- [UnoCSS](https://unocss.dev/) – это атомарный CSS-движок (Atomic/Utility CSS engine), который генерирует CSS на лету на основе используемых в вашем HTML/JSX классах. Это не просто фреймворк, а скорее движок, который можно настраивать под свои нужды. UnoCSS идеально подходит для проектов, где важны производительность и гибкость, позволяя создавать эффективные и поддерживаемые стили без лишнего кода
- [ESLint](http://eslint.org) – это статический анализатор кода (linter) для JavaScript и TypeScript, который помогает находить и исправлять проблемы в коде. Он анализирует ваш код без его выполнения и сообщает о потенциальных ошибках, несоответствиях стилю и проблемных шаблонах. ESLint — это незаменимый инструмент для любого JavaScript/TypeScript разработчика, который помогает поддерживать высокое качество кода, предотвращать ошибки и обеспечивать единообразие стиля в команде
- [Prettier](https://prettier.io) – это инструмент для автоматического форматирования кода ("code formatter"). Он автоматически приводит ваш код к единообразному стилю, избавляя разработчиков от споров о форматировании и рутинной правки отступов, кавычек, точек с запятой и т.д. Prettier – это незаменимый инструмент для современных проектов, который избавляет команды от споров о форматировании, экономит время и обеспечивает согласованность кода across всей codebase
- [Stylelint](https://stylelint.io) — это статический анализатор кода (linter) для CSS и CSS-подобных языков (SCSS, Less, SugarSS), который помогает находить и исправлять ошибки, обеспечивать единообразие стиля и применять лучшие практики в написании стилей. Stylelint – это незаменимый инструмент для поддержания качества CSS-кода, который помогает предотвращать ошибки, обеспечивать единообразие стиля и соблюдать лучшие практики в больших проектах и командах
- [DotENV](https://github.com/motdotla/dotenv) – это утилита/библиотека для управления переменными окружения в приложениях. Она позволяет хранить конфигурацию в отдельном файле (обычно .env) и загружать эти переменные в process.env в Node.js приложениях. DotENV – это существенный инструмент для любого Node.js разработчика, который обеспечивает безопасное и гибкое управление конфигурацией приложения, разделяя код и настройки окружения
- [Husky](https://github.com/typicode/husky) – это инструмент (утилита) для экосистемы Node.js, который  помогает автоматизировать выполнение различных задач в процессе разработки с помощью Git Hooks.  Git Hooks – это скрипты, которые автоматически запускаются при определенных событиях в Git (например, перед коммитом pre-commit или перед пушем pre-push). Основная задача Husky: Автоматизировать проверки кода перед тем, как он попадет в репозиторий Git. Это помогает поддерживать качество кода и избегать распространенных ошибок

# Подготовка среды разработки
## 1. В локальной среде необходимо установить Pnpm и Node.js и Git
```
Внимание!
Требуется Node.js версии 18.x и выше
```
## 2. Конфигурация VS Code

Требуется установить следующие инструменты для повышения эффективности разработки и форматирования кода：
- [Iconify IntelliSense](https://marketplace.visualstudio.com/items?itemName=antfu.iconify) – Плагин для создания значков Iconify
- [unocss](https://marketplace.visualstudio.com/items?itemName=antfu.unocss) - подключаемый модуль unocss prompt
- [I18n](https://marketplace.visualstudio.com/items?itemName=Lokalise.i18n-ally) – союзник-подключаемый модуль i18n
- [Volar](https://marketplace.visualstudio.com/items?itemName=vue.volar) – Необходимо для разработки Volar-vue
- [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint) – Проверка кода скрипта
- [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode) – Форматирование кода
- [Stylelint](https://marketplace.visualstudio.com/items?itemName=stylelint.vscode-stylelint) – форматирование css
- [DotENV](https://marketplace.visualstudio.com/items?itemName=mikestead.dotenv) - Подсветка синтаксиса .env

# Исходный код

Скачайте  код проекта

```
git clone https://github.com/kailong321200875/vue-element-plus-admin.git
```

# Установка

## Установка Node.js

Если Node.js не установлен на вашем компьютере, пожалуйста, установите его, рекомендуется 18.x и выше

```bash {.language-bash .hljs style="background:  #1e1e1e"}
#bash

# Убедитесь, что Node.js успешно установлен
node -v
```

```bash {.language-bash .hljs style="background:  #1e1e1e"}
#bash

# Проверьте, был ли успешно установлен npm
npm -v
```

## Установка Pnpm

Рекомендуется использовать Pnpm для установки зависимостей (если другие менеджеры пакетов не могут его установить, им нужно справиться с этим самостоятельно).

```bash {.language-bash .hljs style="background:  #1e1e1e"}
#bash

# Глобальная установка pnpm через npm (если установлен)
npm install -g pnpm
```

```bash {.language-bash .hljs style="background:  #1e1e1e"}
#bash

# Проверьте, был ли успешно установлен pnpm
pnpm -v

# Обновление pnpm
# Команда специально предназначена для обновления самого pnpm
pnpm self-update
```

## Установка пакетов

В корневом каталоге проекта откройте командное окно для выполнения и терпеливо дождитесь завершения установки.

```bash {.language-bash .hljs style="background:  #1e1e1e"}
#bash

# Основная команда (аналог npm install)
# Обновляет пакеты с учетом их взаимных зависимостей
pnpm install

# или
# Сокращенная версия
pnpm i
```

### Переустановка зависимостей

```bash {.language-bash .hljs style="background:  #1e1e1e"}
# 1. Проверить целостность store (хранилище) (аналог npm cache verify)
pnpm store status

# 2. Переустановить зависимости в проекте
# rm -rf node_modules – полностью удаляет папку node_modules со всеми зависимостями проекта
rm -rf node_modules

# Если есть проблемы - очистите кэш PNPM
# pnpm store prune – полностью удаляет папку node_modules со всеми зависимостями проекта
# Внимание! store prune – удаляет пакеты из глобального хранилища
pnpm store prune

# 3. Удалить файл блокировки версий пакетов
# package-lock.json - файл, который фиксирует точные версии всех зависимостей
rm -rf package-lock.json

# 4. Установить зависимости заново с помощью pnpm
pnpm install
```

#### Другие полезные команды

```bash {.language-bash .hljs style="background:  #1e1e1e"}
# Показывает путь к хранилищу
pnpm store path

# Добавляет пакеты в хранилище
pnpm store add <pkg>
```

## Обновление всех зависимостей до последних версий с учетом зависимостей

Установка самых свежих версии всех пакетов в проекте, даже если в package.json указаны конкретные версии

```bash {.language-bash .hljs style="background:  #1e1e1e"}
#bash

# 1. Создать feature-ветку для обновлений
git checkout -b chore/update-dependencies

# 2. Проверить устаревшие пакеты
# Команда pnpm outdated показывает список пакетов, для которых доступны более новые версии
pnpm outdated

# Current – dерсия, которая сейчас установлена в node_modules
# Wanted – cамая новая версия, которая НЕ ломает semver-диапазон из package.json (Учитывает ^, ~, фиксированные версии)
# Latest – абсолютно последняя версия пакета в npm .Может содержать кардинальные изменения
# Цветовая индикация:
# 🔴 Красный - большая разница между Current и Latest (major обновление)
# 🟡 Желтый - средняя разница (minor обновление)
# 🟢 Зеленый - маленькая разница (patch обновление)
# ⚪ Белый - версия актуальна

# 3. Создать backup package.json (опционально)
cp package.json package.json.backup

# 4. Обновить все пакеты
# Устанавливает самые свежие версии, игнорируя semver-диапазоны (семантические)
# из package.json (^, ~, фиксированные версии)
# pnpm update - безопасно до Wanted версий
# pnpm update --latest - рискованно до Latest версий
# pnpm update package-name - конкретный пакет до Wanted
# pnpm update package-name --latest - конкретный пакет до Latest
pnpm update --latest
# или сокращенная версия
pnpm up -L

# 5. Проверить изменения
git diff package.json

# 6. Запустить тесты
pnpm run test
# или pnpm test

# 7. Проверить сборку (если применимо)
pnpm run build
# или pnpm build          

# 8. Зафиксировать изменения
git add package.json pnpm-lock.json
git commit -m "chore: update all dependencies to latest versions"

# 9. Проверить, что всё работает
pnpm run dev 
# или pnpm dev
```

# или короткая запись:
pnpm up -L

```

Эта команда проигнорирует версии из package.json и установит последние доступные версии всех пакетов (включая зависимости транзитивные, если не указано иное).

📌 Важно: Это может сломать совместимость

#### 🛠 Вариант 2: Использовать npm-check-updates (мощный способ)
Установи утилиту npm-check-updates:

```
bash

pnpm add -g npm-check-updates
```

Затем:

```
bash


ncu -u
```

Иногда Vite кэширует конфигурацию. Очистите кэш:

```bash {.language-bash .hljs style="background:  #1e1e1e"}
#bash

pnpm exec vite --force
rm -rf node_modules/.vite && pnpm run dev
```