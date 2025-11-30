// Объявления типов для глобальных компонентов Vue
// Этот файл расширяет типы Vue для регистрации глобальных компонентов

import 'vue'

// Расширяем интерфейс глобальных компонентов Vue
declare module 'vue' {
  export interface GlobalComponents {
    // Глобальный компонент иконки
    Icon: typeof import('../src/components/Icon/index')['Icon']
    // Глобальный компонент проверки прав доступа
    Permission: typeof import('../src/components/Permission/index')['Permission']
    // Глобальный компонент кнопки
    BaseButton: typeof import('../src/components/Button/index')['BaseButton']
  }
}

// Экспорт пустого объекта для соблюдения правил модулей
export {}