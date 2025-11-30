<script setup lang="ts">
import { ImageCropping } from '@/components/ImageCropping'
import { ref, unref } from 'vue'

// Локальное объявление типов для избежания проблем с импортами
type ComponentRef<T extends abstract new (...args: any) => any> = InstanceType<T> | null

// Определение props компонента с использованием интерфейса
interface Props {
  url?: string
}

defineProps<Props>()

// URL файла для загрузки
const fileUrl = ref('')

// Ссылка на компонент обрезки изображения
const CropperRef = ref<ComponentRef<typeof ImageCropping>>()

// Функция для получения base64 строки обрезанного изображения
const getBase64 = (): string => {
  const base64 = unref(CropperRef)?.cropperExpose?.getCroppedCanvas()?.toDataURL() ?? ''
  return base64
}

// Экспорт методов для использования в родительском компоненте
defineExpose({
  getBase64
})
</script>

<template>
  <div>
    <!-- Компонент обрезки изображения -->
    <ImageCropping ref="CropperRef" :image-url="fileUrl || url" />
  </div>
</template>
