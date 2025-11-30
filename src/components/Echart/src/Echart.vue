<script setup lang="ts">
import type { EChartsOption } from 'echarts'
import echarts from '@/plugins/echarts'
import { debounce } from 'lodash-es'
import 'echarts-wordcloud'
import { propTypes } from '@/utils/propTypes'
import { computed, PropType, ref, unref, watch, onMounted, onBeforeUnmount, onActivated } from 'vue'
import { useAppStore } from '@/store/modules/app'
import { isString } from '@/utils/is'
import { useDesign } from '@/hooks/web/useDesign'

// Инициализация хуков дизайна для получения префиксов классов и переменных
const { getPrefixCls, variables } = useDesign()

// Получение префикса класса для компонента Echart
const prefixCls = getPrefixCls('echart')

// Получение хранилища приложения
const appStore = useAppStore()

// Определение props компонента
const props = defineProps({
  // Опции для ECharts (обязательный параметр)
  options: {
    type: Object as PropType<EChartsOption>,
    required: true
  },
  // Ширина компонента (по умолчанию 100%)
  width: propTypes.oneOfType([Number, String]).def('100%'),
  // Высота компонента (по умолчанию 500px)
  height: propTypes.oneOfType([Number, String]).def('500px')
})

// Вычисляемое свойство для определения темной темы
const isDark = computed(() => appStore.getIsDark)

// Вычисляемое свойство для определения темы ECharts
const theme = computed(() => {
  const echartTheme: boolean | string = unref(isDark) ? true : 'auto'
  return echartTheme
})

// ВЫЧИСЛЯЕМОЕ СВОЙСТВО С ОПЦИЯМИ ДЛЯ ECHARTS
// Исправленная версия - создаем новый объект вместо мутации props
const options = computed(() => {
  return {
    ...props.options, // Копируем все опции из props
    darkMode: unref(theme) // Добавляем свойство darkMode
  }
})

// Ссылка на DOM элемент для размещения ECharts
const elRef = ref<ElRef>()

// Переменная для хранения экземпляра ECharts
let echartRef: Nullable<echarts.ECharts> = null

// Ссылка на элемент контента для отслеживания изменений размера
const contentEl = ref<Element>()

// Вычисляемое свойство для стилей компонента
const styles = computed(() => {
  // Преобразуем ширину в строку (px или %)
  const width = isString(props.width) ? props.width : `${props.width}px`
  // Преобразуем высоту в строку (px или %)
  const height = isString(props.height) ? props.height : `${props.height}px`

  return {
    width,
    height
  }
})

// Функция инициализации графика ECharts
const initChart = () => {
  // Проверяем, что DOM элемент и опции существуют
  if (unref(elRef) && props.options) {
    // Инициализируем ECharts на DOM элементе
    echartRef = echarts.init(unref(elRef) as HTMLElement)
    // Устанавливаем опции для графика
    echartRef?.setOption(unref(options))
  }
}

// Наблюдатель за изменениями опций
watch(
  () => options.value,
  (options) => {
    // Если экземпляр ECharts существует, обновляем опции
    if (echartRef) {
      echartRef?.setOption(options)
    }
  },
  {
    deep: true // Глубокое отслеживание изменений в объекте
  }
)

// Обработчик изменения размера с задержкой (debounce)
const resizeHandler = debounce(() => {
  if (echartRef) {
    echartRef.resize() // Перерисовываем график при изменении размера
  }
}, 100)

// Обработчик изменения размера контента
const contentResizeHandler = async (e: TransitionEvent) => {
  // Если изменилась ширина, вызываем перерисовку
  if (e.propertyName === 'width') {
    resizeHandler()
  }
}

// Хук жизненного цикла: компонент монтирован
onMounted(() => {
  // Инициализируем график с небольшой задержкой
  setTimeout(() => {
    initChart()
  }, 0)

  // Добавляем обработчик изменения размера окна
  window.addEventListener('resize', resizeHandler)

  // Находим элемент контента и добавляем обработчик transitionend
  contentEl.value = document.getElementsByClassName(`${variables.namespace}-layout-content`)[0]
  unref(contentEl) &&
    (unref(contentEl) as Element).addEventListener('transitionend', contentResizeHandler)
})

// Хук жизненного цикла: перед размонтированием компонента
onBeforeUnmount(() => {
  // Удаляем все обработчики событий
  window.removeEventListener('resize', resizeHandler)
  unref(contentEl) &&
    (unref(contentEl) as Element).removeEventListener('transitionend', contentResizeHandler)
})

// Хук жизненного цикла: компонент активирован (в keep-alive)
onActivated(() => {
  // При активации компонента перерисовываем график
  if (echartRef) {
    echartRef.resize()
  }
})
</script>

<template>
  <!-- 
    Контейнер для ECharts 
    - ref: ссылка для доступа к DOM элементу
    - class: классы компонента + унаследованные классы
    - style: динамические стили ширины и высоты
  -->
  <div ref="elRef" :class="[$attrs.class, prefixCls]" :style="styles"></div>
</template>
