// Импортируем плагин ESLint для Vue.js — добавляет правила проверки кода для Vue-компонентов
import pluginVue from 'eslint-plugin-vue'

// Импортируем базовые рекомендованные правила ESLint для JavaScript
import js from '@eslint/js'

// Импортируем конфигурации и парсер TypeScript для ESLint — позволяет анализировать TypeScript-код
import tseslint from 'typescript-eslint'

// Импортируем парсер для .vue-файлов, чтобы ESLint мог корректно разбирать однофайловые компоненты Vue
import vueParser from 'vue-eslint-parser'

// Импортируем плагин для интеграции Prettier — позволяет использовать Prettier как правило линтинга
import prettier from 'eslint-plugin-prettier'

// Экспортируем конфигурацию ESLint как массив конфигов (новый формат ESLint 9+)
export default tseslint.config(
  {
    // Указываем, к каким файлам применять эту конфигурацию — все .ts, .tsx и .vue файлы в папке src
    files: ['src/**/*.ts', 'src/**/*.tsx', 'src/**/*.vue'],
    // Расширяем базовые конфигурации:
    // - стандартные рекомендации ESLint для JS
    // - рекомендованные правила от @typescript-eslint
    // - базовые правила для Vue (только essential — минимальный набор)
    extends: [
      js.configs.recommended,
      ...tseslint.configs.recommended,
      ...pluginVue.configs['flat/essential']
    ],
    // Подключаем плагин Prettier, чтобы он работал как часть линтинга
    plugins: {
      prettier
    },
    // Настройки языка и парсера
    languageOptions: {
      // Используем vue-eslint-parser как основной парсер — он понимает структуру .vue-файлов
      parser: vueParser,
      // Опции парсера
      parserOptions: {
        // Внутри .vue-файлов (в блоке <script>) используем TypeScript-парсер
        parser: tseslint.parser,
        // Указываем, что код использует модульную систему (ES modules)
        sourceType: 'module',
        // Версия ECMAScript — 2020 (поддержка современных фич: optional chaining, nullish coalescing и т.д.)
        ecmaVersion: 2020,
        // Дополнительные возможности синтаксиса
        ecmaFeatures: {
          // Включаем поддержку JSX (полезно, если в проекте используется JSX в Vue)
          jsx: true
        }
      }
    },
    // Пользовательские правила линтинга — многие отключены для гибкости разработки
    rules: {
      // Ошибки форматирования по Prettier будут считаться ошибками линтинга
      'prettier/prettier': 'error',
      // Отключаем предупреждение о "лишних" экранированиях в строках
      'no-useless-escape': 0,
      // Отключаем проверку на использование необъявленных переменных (может мешать в Vue, где переменные приходят из шаблона)
      'no-undef': 0,
      // Отключаем предупреждение, если выражение типа не используется (например, в условиях)
      '@typescript-eslint/no-unused-expressions': 0,
      // Отключаем ошибку для типа Function — иногда используется как тип функции
      '@typescript-eslint/no-unsafe-function-type': 0,
      // Отключаем запрет на деструктуризацию props в setup — в некоторых случаях это допустимо
      'vue/no-setup-props-destructure': 0,
      // Отключаем проверку на использование зарезервированных имён для компонентов (например, «input», «div»)
      'vue/no-reserved-component-names': 0,
      // Отключаем запрет на комментарии типа // @ts-ignore
      '@typescript-eslint/ban-ts-ignore': 0,
      // Не требуем явно указывать тип возвращаемого значения у функций
      '@typescript-eslint/explicit-function-return-type': 0,
      // Разрешаем использовать тип `any` в TypeScript
      '@typescript-eslint/no-explicit-any': 0,
      // Разрешаем использовать require() в TypeScript (иначе будет ошибка)
      '@typescript-eslint/no-var-requires': 0,
      // Разрешаем пустые функции (например, заглушки)
      '@typescript-eslint/no-empty-function': 0,
      // Отключаем проверку формата имён кастомных событий в компонентах (обычно kebab-case)
      'vue/custom-event-name-casing': 0,
      // Отключаем ошибку использования переменной до её объявления (иногда нужно в замыканиях)
      'no-use-before-define': 0,
      // То же, но для TypeScript-версии правила
      '@typescript-eslint/no-use-before-define': 0,
      // Отключаем запрет на комментарии типа // @ts-expect-error и другие
      '@typescript-eslint/ban-ts-comment': 0,
      // Отключаем запрет на использование некоторых типов (например, `{}` вместо `Record<string, unknown>`)
      '@typescript-eslint/ban-types': 0,
      // Разрешаем использовать оператор `` (non-null assertion) в TypeScript
      '@typescript-eslint/no-non-null-assertion': 0,
      // Не требуем явно указывать типы на границах модулей (экспортах)
      '@typescript-eslint/explicit-module-boundary-types': 0,
      // Отключаем проверку неиспользуемых переменных — пусть работает только TypeScript
      '@typescript-eslint/no-unused-vars': 0,
      'no-unused-vars': 0,
      // Отключаем правило о пробеле перед скобками в определении функции
      'space-before-function-paren': 0,
      // Отключаем сортировку атрибутов в тегах Vue (class, id, v-model и т.д.)
      'vue/attributes-order': 0,
      // Не требуем, чтобы в каждом файле был только один компонент
      'vue/one-component-per-file': 0,
      // Отключаем перенос закрывающей скобки тега на новую строку
      'vue/html-closing-bracket-newline': 0,
      // Не ограничиваем количество атрибутов в одной строке
      'vue/max-attributes-per-line': 0,
      // Отключаем перенос содержимого многострочных элементов на новую строку
      'vue/multiline-html-element-content-newline': 0,
      // Отключаем перенос содержимого однострочных элементов
      'vue/singleline-html-element-content-newline': 0,
      // Не требуем использовать kebab-case для атрибутов
      'vue/attribute-hyphenation': 0,
      // Не требуем указывать default у props
      'vue/require-default-prop': 0,
      // Не требуем явно указывать emits в компоненте
      'vue/require-explicit-emits': 0,
      // Настройка правила закрытия тегов:
      // - пустые теги (например, <img>) — всегда с `/` (self-closing)
      // - обычные теги — без `/`
      // - компоненты — всегда с `/`
      'vue/html-self-closing': [
        1, // предупреждение (не ошибка)
        {
          html: {
            void: 'always',      // <img /> — всегда
            normal: 'never',     // <div></div> — никогда
            component: 'always'  // <MyComponent /> — всегда
          },
          svg: 'always',         // SVG-элементы — всегда self-closing
          math: 'always'         // MathML — тоже
        }
      ],
      // Отключаем требование, чтобы имена компонентов состояли из нескольких слов
      'vue/multi-word-component-names': 0,
      // Отключаем запрет на использование v-html (может быть нужно для рендеринга HTML)
      'vue/no-v-html': 0,
      // Отключаем требование оборачивать анимацию в transition при использовании v-show
      'vue/require-toggle-inside-transition': 0,
      //  Игнорирование импортов изображений
      // 'import/no-unresolved': 0,
    }
  }
)

// ESLint должен быть установлен
// Файл eslint.config.mjs в проекте  — это конфигурация для ESLint, написанная в современном формате ES-модулей (ESM).
// Он определяет, какие правила проверки кода должны применяться к JavaScript и TypeScript-файлам в проекте.
// 
// 🎯 Основное назначение
// Этот файл:
// - Задаёт правила линтинга (проверки качества кода)
// - Подключает нужные плагины (например, для Vue, TypeScript, React)
// - Определяет, какие ошибки и предупреждения показывать
// - Помогает поддерживать единый стиль кода в команде

// 🔧 Что такое .mjs и почему не .eslintrc.js?
// - .mjs — это расширение для ES-модулей (ESM), современного стандарта JavaScript 
// - Это новый способ настройки ESLint (начиная с версии ESLint v9+)
// - Вместо старого формата module.exports используется export default

// Пример содержимого eslint.config.mjs:
// export default [
//   {
//     files: ['src/**/*.{js,ts,vue}'],
//     languageOptions: {
//       ecmaVersion: 2022,
//       sourceType: 'module'
//     },
//     rules: {
//       'no-console': 'warn',
//       'no-debugger': 'error',
//       'semi': ['error', 'always'],
//       'quotes': ['error', 'single']
//     },
//     plugins: {
//       vue: await import('eslint-plugin-vue'),
//       '@typescript-eslint': await import('@typescript-eslint/eslint-plugin')
//     }
//   }
// ]
 
// ✅ Какие задачи решает ESLint в этом проекте?
// Задача                         Пример
// 🔍 Поиск ошибок	              == вместо ===, необъявленные переменные
// 🧼 Форматирование стиля	      Кавычки, точки с запятой, отступы
// 🚫 Запрет плохих практик 	    console.log в продакшене, debugger
// 📏 Соблюдение стандартов	      Airbnb, Standard, или кастомные правила
// 🧩 Поддержка Vue и TypeScript  Проверка <script> в .vue-файлах, типы в TS

// 📦 Какие плагины обычно подключены?
// В eslint.config.mjs текущем проекте используются:
// Плагин                             Назначение
// eslint-plugin-vue                  Проверка Vue-компонентов (шаблоны, скрипты, правила)
// @typescript-eslint/eslint-plugin   Проверка TypeScript-кода
// @typescript-eslint/parser          Парсер для TS, чтобы ESLint понимал синтаксис
// eslint-plugin-import               Проверка корректности импортов

// 🔄 Как работает в проекте?
// Когда вы:
// - Сохраняете файл
// - Или запускаете команду npm run lint
//  → ESLint:
// 1. Читает eslint.config.mjs
// 2. Применяет правила ко всем указанным файлам
// 3. Показывает ошибки/предупреждения в терминале или в редакторе (VS Code и др.)

// 💡 Пример команды из package.json
// "scripts": {
//   "lint": "eslint . --ext .js,.ts,.vue",
//   "lint:fix": "eslint . --ext .js,.ts,.vue --fix"
// }
// - npm run lint — проверить код
// - npm run lint:fix — проверить и автоматически исправить, где возможно

// ✅ Можно ли работать без него?
// Технически — да, но не стоит:
// - Без линтинга код может быть нестабильным
// - Легко допустить ошибки (==, undefined, console.log)
// - В команде стиль кода быстро “расползётся”

// 👉 Но если вы локально разрабатываете один, и не хотите строгих правил — можно временно отключить.

// 📌 Вывод
// eslint.config.mjs — это современная конфигурация линтера ESLint, которая:
// - Контролирует качество кода
// - Поддерживает единый стиль
// - Интегрируется с Vue и TypeScript
// - Работает в связке с редактором и CI/CD
// - Это важный файл для поддержания порядка в коде, особенно в крупных проектах.
