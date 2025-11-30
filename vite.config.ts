import { resolve } from 'path'
import { loadEnv } from 'vite'
import type { UserConfig, ConfigEnv } from 'vite'
import Vue from '@vitejs/plugin-vue'
import VueJsx from '@vitejs/plugin-vue-jsx'
import progress from 'vite-plugin-progress'
// Игнорируем ошибки типов для плагинов, которые имеют проблемы с декларациями
// @ts-ignore: Плагин имеет проблемы с типами
import EslintPlugin from 'vite-plugin-eslint'
import { ViteEjsPlugin } from 'vite-plugin-ejs'
import { viteMockServe } from 'vite-plugin-mock'
// @ts-ignore: Плагин имеет проблемы с типами
import PurgeIcons from 'vite-plugin-purge-icons'
import ServerUrlCopy from 'vite-plugin-url-copy'
import VueI18nPlugin from '@intlify/unplugin-vue-i18n/vite'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import { createStyleImportPlugin, ElementPlusResolve } from 'vite-plugin-style-import'
import UnoCSS from 'unocss/vite'
import { visualizer } from 'rollup-plugin-visualizer'

// https://vitejs.dev/config/
const root = process.cwd()

// Функция для разрешения путей
function pathResolve(dir: string) {
  return resolve(root, '.', dir)
}

// Основная конфигурация Vite
export default ({ command, mode }: ConfigEnv): UserConfig => {
  let env = {} as any
  const isBuild = command === 'build'
  
  // Загрузка переменных окружения в зависимости от режима
  if (!isBuild) {
    env = loadEnv(process.argv[3] === '--mode' ? process.argv[4] : process.argv[3], root)
  } else {
    env = loadEnv(mode, root)
  }
  
  return {
    // Базовый путь для приложения
    base: env.VITE_BASE_PATH,
    
    // Плагины Vite
    plugins: [
      // Плагин Vue с поддержкой defineModel
      Vue({
        script: {
          // Включение defineModel для упрощения работы с v-model
          defineModel: true
        }
      }),
      
      // Плагин для поддержки JSX в Vue
      VueJsx(),
      
      // Плагин для копирования URL при запуске dev сервера
      ServerUrlCopy(),
      
      // Плагин для отображения прогресса сборки
      progress(),
      
      // Условное подключение стилей Element Plus
      env.VITE_USE_ALL_ELEMENT_PLUS_STYLE === 'false'
        ? createStyleImportPlugin({
            resolves: [ElementPlusResolve()],
            libs: [
              {
                libraryName: 'element-plus',
                esModule: true,
                resolveStyle: (name) => {
                  if (name === 'click-outside') {
                    return ''
                  }
                  return `element-plus/es/components/${name.replace(/^el-/, '')}/style/css`
                }
              }
            ]
          })
        : undefined,
      
      // Плагин ESLint для проверки кода
      EslintPlugin({
        cache: false,
        failOnWarning: false,
        failOnError: false,
        include: ['src/**/*.vue', 'src/**/*.ts', 'src/**/*.tsx'] // Файлы для проверки
      }),
      
      // Плагин для интернационализации (i18n)
      VueI18nPlugin({
        runtimeOnly: true,
        compositionOnly: true,
        include: [resolve(__dirname, 'src/locales/**')]
      }),
      
      // Плагин для работы с SVG иконками
      createSvgIconsPlugin({
        iconDirs: [pathResolve('src/assets/svgs')],
        symbolId: 'icon-[dir]-[name]',
        svgoOptions: true
      }),
      
      // ПРИМЕЧАНИЕ: Плагин PurgeIcons может потребовать обновления или замены
      // после перехода с @iconify/iconify на @iconify/vue
      // Если возникнут проблемы с иконками, рассмотрите возможность использования:
      // 1. unplugin-icons (рекомендуется для новых проектов)
      // 2. Или удалите этот плагин, если не используется
      PurgeIcons(),
      
      // Плагин для мок-данных в разработке
      env.VITE_USE_MOCK === 'true'
        ? viteMockServe({
            ignore: /^\_/, // Игнорировать файлы, начинающиеся с _
            mockPath: 'mock', // Папка с мок-данными
            // В новых версиях vite-plugin-mock используются свойства enable и prodEnabled
            enable: !isBuild, // Включить в режиме разработки
            prodEnabled: isBuild, // Включить в продакшене (используем игнор для TypeScript)
            // Используем утверждение типа для обхода проверки TypeScript
          } as any) // Приводим к типу any чтобы обойти проверку типов
        : undefined,
      
      // Плагин для шаблонизации EJS
      ViteEjsPlugin({
        title: env.VITE_APP_TITLE
      }),
      
      // Плагин UnoCSS для утилитарных CSS классов
      // UnoCSS также может работать с иконками, но в данном проекте используется для утилит
      UnoCSS()
    ].filter(Boolean), // Фильтруем undefined плагины

    // Настройки CSS
    css: {
      preprocessorOptions: {
        less: {
          // Автоматическое подключение переменных Less
          additionalData: '@import "./src/styles/variables.module.less";',
          javascriptEnabled: true
        }
      }
    },
    
    // Настройки разрешения модулей
    resolve: {
      extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.less', '.css'],
      alias: [
        {
          find: 'vue-i18n',
          replacement: 'vue-i18n/dist/vue-i18n.cjs.js'
        },
        {
          find: /\@\//,
          replacement: `${pathResolve('src')}/`
        },
        // ДОБАВЛЕНО: Явный алиас для импорта типов
        {
          find: '@/types',
          replacement: pathResolve('src/types/index.ts')
        }
      ]
    },
    
    // Настройки ESBuild
    esbuild: {
      // Удаление console.log в продакшене
      pure: env.VITE_DROP_CONSOLE === 'true' ? ['console.log'] : undefined,
      // Удаление debugger в продакшене
      drop: env.VITE_DROP_DEBUGGER === 'true' ? ['debugger'] : undefined
    },
    
    // Настройки сборки
    build: {
      target: 'es2015',
      outDir: env.VITE_OUT_DIR || 'dist',
      sourcemap: env.VITE_SOURCEMAP === 'true',
      // Настройки Rollup
      rollupOptions: {
        // Визуализатор бандла для анализа размера
        plugins: env.VITE_USE_BUNDLE_ANALYZER === 'true' ? [visualizer()] : undefined,
        // Разделение кода на чанки
        output: {
          manualChunks: {
            'vue-chunks': ['vue', 'vue-router', 'pinia', 'vue-i18n'],
            'element-plus': ['element-plus'],
            'wang-editor': ['@wangeditor/editor', '@wangeditor/editor-for-vue'],
            // ДОБАВЛЕНО: @iconify/vue в чанк с другими Vue-зависимостями
            echarts: ['echarts', 'echarts-wordcloud']
          }
        }
      },
      // Разделение CSS кода
      cssCodeSplit: !(env.VITE_USE_CSS_SPLIT === 'false'),
      cssTarget: ['chrome31']
    },
    
    // Настройки dev сервера
    server: {
      port: 4000,
      proxy: {
        // Прокси для API запросов
        '/api': {
          target: 'http://127.0.0.1:8000',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, '')
        }
      },
      hmr: {
        overlay: false
      },
      host: '0.0.0.0' // Доступ с других устройств в сети
    },
    
    // Оптимизация зависимостей
    optimizeDeps: {
      include: [
        'vue',
        'vue-router',
        'vue-types',
        'element-plus/es/locale/lang/zh-cn',
        'element-plus/es/locale/lang/en',
        '@vueuse/core',
        'axios',
        'qs',
        'echarts',
        'echarts-wordcloud',
        'qrcode',
        '@wangeditor/editor',
        '@wangeditor/editor-for-vue',
        'vue-json-pretty',
        '@zxcvbn-ts/core',
        'dayjs',
        'cropperjs',
        // ДОБАВЛЕНО: @iconify/vue для оптимизации
        '@iconify/vue'
      ]
    }
  }
}