// Глобальные объявления типов для проекта Vue Element Plus Admin
// Этот файл расширяет глобальное пространство имен TypeScript

import type { CSSProperties } from 'vue'
import type { RawAxiosRequestHeaders } from 'axios'

// Объявляем глобальное пространство имен для наших типов
declare global {
  // Универсальная функция
  interface Fn<T = any> {
    (...arg: T[]): T
  }

  // Тип для nullable значений
  type Nullable<T> = T | null

  // Ссылка на HTML элемент
  type ElRef<T extends HTMLElement = HTMLDivElement> = Nullable<T>

  // Упрощенный Recordable тип
  type Recordable<T = any> = Record<string, T>

  // Утилита для удаления readonly модификатора
  type RemoveReadonly<T> = {
    -readonly [P in keyof T]: T[P]
  }

  // Типы локализации
  type LocaleType = 'zh-CN' | 'en'

  // Типы для таймеров
  type TimeoutHandle = ReturnType<typeof setTimeout>
  type IntervalHandle = ReturnType<typeof setInterval>

  // Типы для Element Plus
  type ElementPlusInfoType = 'success' | 'info' | 'warning' | 'danger'

  // Типы layout
  type LayoutType = 'classic' | 'topLeft' | 'top' | 'cutMenu'

  // Типы для Axios
  type AxiosContentType =
    | 'application/json'
    | 'application/x-www-form-urlencoded'
    | 'multipart/form-data'
    | 'text/plain'

  type AxiosMethod = 'get' | 'post' | 'delete' | 'put'

  type AxiosResponseType = 'arraybuffer' | 'blob' | 'document' | 'json' | 'text' | 'stream'

  interface AxiosConfig {
    params?: any
    data?: any
    url?: string
    method?: AxiosMethod
    headers?: RawAxiosRequestHeaders
    responseType?: AxiosResponseType
  }

  // Интерфейс ответа API
  interface IResponse<T = any> {
    code: number
    data: T extends any ? T : T & any
  }

  // Интерфейс для тем оформления
  interface ThemeTypes {
    elColorPrimary?: string
    leftMenuBorderColor?: string
    leftMenuBgColor?: string
    leftMenuBgLightColor?: string
    leftMenuBgActiveColor?: string
    leftMenuCollapseBgActiveColor?: string
    leftMenuTextColor?: string
    leftMenuTextActiveColor?: string
    logoTitleTextColor?: string
    logoBorderColor?: string
    topHeaderBgColor?: string
    topHeaderTextColor?: string
    topHeaderHoverColor?: string
    topToolBorderColor?: string
  }

  // Интерфейс для переменных окружения Vite
  interface ImportMetaEnv {
    readonly VITE_NODE_ENV: string
    readonly VITE_APP_TITLE: string
    readonly VITE_API_BASE_PATH: string
    readonly VITE_BASE_PATH: string
    readonly VITE_DROP_DEBUGGER: string
    readonly VITE_DROP_CONSOLE: string
    readonly VITE_SOURCEMAP: string
    readonly VITE_OUT_DIR: string
    readonly VITE_USE_BUNDLE_ANALYZER: string
    readonly VITE_USE_ALL_ELEMENT_PLUS_STYLE: string
    readonly VITE_USE_MOCK: string
    readonly VITE_USE_CSS_SPLIT: string
    readonly VITE_USE_ONLINE_ICON: string
    readonly VITE_ICON_PREFIX: string
    readonly VITE_HIDE_GLOBAL_SETTING: string
  }
}

// Экспорт пустого объекта для соблюдения правил модулей
export {}