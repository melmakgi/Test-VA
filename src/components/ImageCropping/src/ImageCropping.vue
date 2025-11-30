<script setup lang="ts">
import { useDesign } from '@/hooks/web/useDesign'
import { nextTick, unref, ref, watch, onBeforeUnmount, onMounted, computed } from 'vue'
import Cropper from 'cropperjs'
// В cropperjs 2.1.0 стили встроены в JS, поэтому импорт CSS не требуется
// import 'cropperjs/dist/cropper.css' // Удаляем эту строку
import { ElDivider, ElUpload, UploadFile, ElMessage, ElTooltip } from 'element-plus'
import { useDebounceFn } from '@vueuse/core'
import { BaseButton } from '@/components/Button'

const { getPrefixCls } = useDesign()

const prefixCls = getPrefixCls('image-cropping')

// Определяем свойства компонента
const props = defineProps({
  imageUrl: {
    type: String,
    default: '',
    required: true
  },
  cropBoxWidth: {
    type: Number,
    default: 200
  },
  cropBoxHeight: {
    type: Number,
    default: 200
  },
  boxWidth: {
    type: [Number, String],
    default: 425
  },
  boxHeight: {
    type: [Number, String],
    default: 320
  },
  showResult: {
    type: Boolean,
    default: true
  },
  showActions: {
    type: Boolean,
    default: true
  }
})

// Функция для получения base64 изображения с задержкой
const getBase64 = useDebounceFn(() => {
  imgBase64.value = unref(cropperRef)?.getCroppedCanvas()?.toDataURL() ?? ''
}, 80)

// Функция сброса области обрезки
const resetCropBox = () => {
  const containerData = unref(cropperRef)?.getContainerData()
  unref(cropperRef)?.setCropBoxData({
    width: props.cropBoxWidth,
    height: props.cropBoxHeight,
    left: (containerData?.width || 0) / 2 - 100,
    top: (containerData?.height || 0) / 2 - 100
  })
  imgBase64.value = unref(cropperRef)?.getCroppedCanvas()?.toDataURL() ?? ''
}

// Вычисляемые стили для контейнера
const getBoxStyle = computed(() => {
  return {
    width: `${props.boxWidth}px`,
    height: `${props.boxHeight}px`
  }
})

// Вычисляемые стили для области обрезки
const getCropBoxStyle = computed(() => {
  return {
    width: `${props.cropBoxWidth}px`,
    height: `${props.cropBoxHeight}px`
  }
})

// Функция для получения размеров с масштабированием
const getScaleSize = (scale: number) => {
  return {
    width: props.cropBoxWidth * scale + 'px',
    height: props.cropBoxHeight * scale + 'px'
  }
}

// Реактивные переменные
const imgBase64 = ref('')
const imgRef = ref<HTMLImageElement>()
// Используем any для обхода проблем с типами Cropper
const cropperRef = ref<any>()

// Инициализация Cropper
const intiCropper = () => {
  if (!unref(imgRef)) return
  const imgEl = unref(imgRef)!

  // Создаем опции для Cropper с типом any чтобы обойти проблемы с типами
  const cropperOptions: any = {
    aspectRatio: 1, // Соотношение сторон
    viewMode: 1, // Режим просмотра
    dragMode: 'move', // Режим перетаскивания
    // cropBoxResizable: false, // Возможность изменения размера области обрезки
    // cropBoxMovable: false, // Возможность перемещения области обрезки
    toggleDragModeOnDblclick: false, // Переключение режима перетаскивания по двойному клику
    checkCrossOrigin: false, // Проверка кросс-доменных источников
    ready() {
      // Функция, вызываемая когда Cropper готов
      resetCropBox()
    },
    cropmove() {
      // Функция, вызываемая при перемещении области обрезки
      getBase64()
    },
    zoom() {
      // Функция, вызываемая при масштабировании
      getBase64()
    },
    crop() {
      // Функция, вызываемая при обрезке
      getBase64()
    }
  }

  cropperRef.value = new Cropper(imgEl, cropperOptions)
}

// Обработчик изменения загружаемого файла
const uploadChange = (uploadFile: UploadFile) => {
  // Проверяем, является ли файл изображением
  if (uploadFile?.raw?.type.indexOf('image') === -1) {
    ElMessage.error('Пожалуйста, загрузите файл в формате изображения')
    return
  }
  if (!uploadFile.raw) return
  // Получаем URL для загруженного изображения
  const url = URL.createObjectURL(uploadFile.raw)
  unref(cropperRef)?.replace(url)
}

// Функция сброса Cropper
const reset = () => {
  unref(cropperRef)?.reset()
}

// Функция вращения изображения
const rotate = (deg: number) => {
  unref(cropperRef)?.rotate(deg)
}

// Переменные для масштабирования по осям
const scaleX = ref(1)
const scaleY = ref(1)

// Функция масштабирования по осям
const scale = (type: 'scaleX' | 'scaleY') => {
  if (type === 'scaleX') {
    scaleX.value = scaleX.value === 1 ? -1 : 1
    unref(cropperRef)?.[type](unref(scaleX))
  } else {
    scaleY.value = scaleY.value === 1 ? -1 : 1
    unref(cropperRef)?.[type](unref(scaleY))
  }
}

// Функция масштабирования (зум)
const zoom = (num: number) => {
  unref(cropperRef)?.zoom(num)
}

// Хуки жизненного цикла
onMounted(() => {
  intiCropper()
})

// Наблюдатель за изменением URL изображения
watch(
  () => props.imageUrl,
  async (url) => {
    if (url) {
      unref(cropperRef)?.replace(url)
      await nextTick()
      resetCropBox()
    }
  }
)

// Очистка при размонтировании компонента
onBeforeUnmount(() => {
  unref(cropperRef)?.destroy()
})

// Экспоз методов компонента
defineExpose({
  cropperExpose: cropperRef
})
</script>

<template>
  <div
    :class="{
      [prefixCls]: true,
      'flex items-center': showResult
    }"
  >
    <div>
      <!-- Контейнер для изображения -->
      <div :style="getBoxStyle" class="flex justify-center items-center">
        <img
          v-show="imageUrl"
          ref="imgRef"
          :src="imageUrl"
          class="block max-w-full"
          crossorigin="anonymous"
          alt=""
          srcset=""
        />
      </div>
      <!-- Панель действий -->
      <div v-if="showActions" class="mt-10px flex items-center">
        <div class="flex items-center">
          <!-- Кнопка загрузки файла -->
          <ElTooltip content="Выбрать файл" placement="bottom">
            <ElUpload
              action="''"
              accept="image/*"
              :auto-upload="false"
              :show-file-list="false"
              :on-change="uploadChange"
            >
              <BaseButton size="small" type="primary" class="mt-2px"
                ><Icon icon="vi-ep:upload-filled"
              /></BaseButton>
            </ElUpload>
          </ElTooltip>
        </div>
        <div class="flex items-center justify-end flex-1">
          <!-- Кнопка сброса -->
          <ElTooltip content="Сбросить" placement="bottom">
            <BaseButton size="small" type="primary" @click="reset"
              ><Icon icon="vi-ep:refresh"
            /></BaseButton>
          </ElTooltip>
          <!-- Кнопка вращения против часовой стрелки -->
          <ElTooltip content="Повернуть против часовой стрелки" placement="bottom">
            <BaseButton size="small" type="primary" @click="rotate(-45)"
              ><Icon icon="vi-ant-design:rotate-left-outlined"
            /></BaseButton>
          </ElTooltip>
          <!-- Кнопка вращения по часовой стрелке -->
          <ElTooltip content="Повернуть по часовой стрелке" placement="bottom">
            <BaseButton size="small" type="primary" @click="rotate(45)"
              ><Icon icon="vi-ant-design:rotate-right-outlined"
            /></BaseButton>
          </ElTooltip>
          <!-- Кнопка горизонтального отражения -->
          <ElTooltip content="Отразить по горизонтали" placement="bottom">
            <BaseButton size="small" type="primary" @click="scale('scaleX')"
              ><Icon icon="vi-vaadin:arrows-long-h"
            /></BaseButton>
          </ElTooltip>
          <!-- Кнопка вертикального отражения -->
          <ElTooltip content="Отразить по вертикали" placement="bottom">
            <BaseButton size="small" type="primary" @click="scale('scaleY')"
              ><Icon icon="vi-vaadin:arrows-long-v"
            /></BaseButton>
          </ElTooltip>
          <!-- Кнопка увеличения -->
          <ElTooltip content="Увеличить" placement="bottom">
            <BaseButton size="small" type="primary" @click="zoom(0.1)"
              ><Icon icon="vi-ant-design:zoom-in-outlined"
            /></BaseButton>
          </ElTooltip>
          <!-- Кнопка уменьшения -->
          <ElTooltip content="Уменьшить" placement="bottom">
            <BaseButton size="small" type="primary" @click="zoom(-0.1)"
              ><Icon icon="vi-ant-design:zoom-out-outlined"
            /></BaseButton>
          </ElTooltip>
        </div>
      </div>
    </div>
    <!-- Область предпросмотра результатов -->
    <div v-if="imgBase64 && showResult" class="ml-20px">
      <div class="flex justify-center items-center">
        <!-- Основное превью обрезанного изображения -->
        <img :src="imgBase64" class="rounded-[50%]" :style="getCropBoxStyle" />
      </div>
      <ElDivider />
      <div class="flex justify-center items-center">
        <!-- Превью с разным масштабом -->
        <img :src="imgBase64" class="rounded-[50%]" :style="getScaleSize(0.2)" />
        <img :src="imgBase64" class="rounded-[50%] ml-20px" :style="getScaleSize(0.25)" />
        <img :src="imgBase64" class="rounded-[50%] ml-20px" :style="getScaleSize(0.3)" />
        <img :src="imgBase64" class="rounded-[50%] ml-20px" :style="getScaleSize(0.35)" />
      </div>
    </div>
  </div>
</template>
