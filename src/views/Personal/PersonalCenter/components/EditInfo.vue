<script lang="ts" setup>
import { FormSchema, Form } from '@/components/Form'
import { useForm } from '@/hooks/web/useForm'
import { useValidator } from '@/hooks/web/useValidator'
import { reactive, ref, watch } from 'vue'
import { ElDivider, ElMessage, ElMessageBox } from 'element-plus'

// Определение props компонента
const props = defineProps({
  userInfo: {
    type: Object,
    default: () => ({})
  }
})

// Инициализация валидаторов
const { required, phone, maxlength, email } = useValidator()

// Схема формы для редактирования информации
const formSchema = reactive<FormSchema[]>([
  {
    field: 'realName',
    label: 'Реальное имя',
    component: 'Input',
    colProps: {
      span: 24
    }
  },
  {
    field: 'phoneNumber',
    label: 'Номер телефона',
    component: 'Input',
    colProps: {
      span: 24
    }
  },
  {
    field: 'email',
    label: 'Email',
    component: 'Input',
    colProps: {
      span: 24
    }
  }
])

// Правила валидации формы
const rules = reactive({
  realName: [required(), maxlength(50)],
  phoneNumber: [phone()],
  email: [email()]
})

// Регистрация формы и получение методов работы с формой
const { formRegister, formMethods } = useForm()
const { setValues, getElFormExpose } = formMethods

// Наблюдатель за изменением данных пользователя
watch(
  () => props.userInfo,
  (value) => {
    setValues(value)
  },
  {
    immediate: true,
    deep: true
  }
)

// Состояние загрузки при сохранении
const saveLoading = ref(false)

// Функция сохранения формы
const save = async () => {
  const elForm = await getElFormExpose()

  // Валидация формы с обработкой ошибок
  const valid = await elForm?.validate().catch((err: unknown) => {
    console.log('Ошибка валидации:', err)
  })

  if (valid) {
    // Подтверждение действия пользователем
    ElMessageBox.confirm('Подтверждаете изменения?', 'Подтверждение', {
      confirmButtonText: 'Подтвердить',
      cancelButtonText: 'Отмена',
      type: 'warning'
    })
      .then(async () => {
        try {
          saveLoading.value = true
          // TODO: Реализовать вызов API для обновления информации
          // await updateUserInfoApi(formData)
          ElMessage.success('Информация успешно обновлена')
        } catch (error) {
          console.error('Ошибка при сохранении:', error)
          ElMessage.error('Ошибка при обновлении информации')
        } finally {
          saveLoading.value = false
        }
      })
      .catch(() => {
        // Пользователь отменил действие
      })
  }
}
</script>

<template>
  <!-- Форма редактирования информации -->
  <Form :rules="rules" @register="formRegister" :schema="formSchema" />
  <ElDivider />
  <!-- Кнопка сохранения -->
  <BaseButton type="primary" @click="save">Сохранить</BaseButton>
</template>
