<script setup lang="ts">
import { Form, FormSchema } from '@/components/Form'
import { useForm } from '@/hooks/web/useForm'
import { reactive, ref } from 'vue'
import { useValidator } from '@/hooks/web/useValidator'
import { ElMessage, ElMessageBox, ElDivider } from 'element-plus'

// Локальное объявление типов для избежания проблем с импортами
interface PasswordForm {
  password: string
  newPassword: string
  newPassword2: string
}

// Инициализация валидаторов
const { required } = useValidator()

// Схема формы для смены пароля
const formSchema = reactive<FormSchema[]>([
  {
    field: 'password',
    label: 'Текущий пароль',
    component: 'InputPassword',
    colProps: {
      span: 24
    }
  },
  {
    field: 'newPassword',
    label: 'Новый пароль',
    component: 'InputPassword',
    colProps: {
      span: 24
    },
    componentProps: {
      strength: true // Включение индикатора силы пароля
    }
  },
  {
    field: 'newPassword2',
    label: 'Подтверждение нового пароля',
    component: 'InputPassword',
    colProps: {
      span: 24
    },
    componentProps: {
      strength: true // Включение индикатора силы пароля
    }
  }
])

// Правила валидации формы
const rules = reactive({
  password: [required()],
  newPassword: [
    required(),
    {
      // Асинхронный валидатор для проверки совпадения паролей
      asyncValidator: async (_: unknown, val: string, callback: (error?: Error) => void) => {
        const formData = (await getFormData()) as PasswordForm
        const { newPassword2 } = formData
        if (val !== newPassword2) {
          callback(new Error('Новый пароль и подтверждение не совпадают'))
        } else {
          callback()
        }
      }
    }
  ],
  newPassword2: [
    required(),
    {
      // Асинхронный валидатор для проверки совпадения паролей
      asyncValidator: async (_: unknown, val: string, callback: (error?: Error) => void) => {
        const formData = (await getFormData()) as PasswordForm
        const { newPassword } = formData
        if (val !== newPassword) {
          callback(new Error('Подтверждение пароля не совпадает с новым паролем'))
        } else {
          callback()
        }
      }
    }
  ]
})

// Регистрация формы и получение методов работы с формой
const { formRegister, formMethods } = useForm()
const { getFormData, getElFormExpose } = formMethods

// Состояние загрузки при сохранении
const saveLoading = ref(false)

// Функция сохранения формы смены пароля
const save = async (): Promise<void> => {
  const elForm = await getElFormExpose()

  // Валидация формы с обработкой ошибок
  const valid = await elForm?.validate().catch((err: unknown) => {
    console.log('Ошибка валидации формы:', err)
  })

  if (valid) {
    // Подтверждение действия пользователем
    ElMessageBox.confirm('Подтверждаете изменение пароля?', 'Подтверждение', {
      confirmButtonText: 'Подтвердить',
      cancelButtonText: 'Отмена',
      type: 'warning'
    })
      .then(async () => {
        try {
          saveLoading.value = true
          // TODO: Реализовать вызов API для смены пароля
          // await changePasswordApi(formData)
          ElMessage.success('Пароль успешно изменен')
        } catch (error) {
          console.error('Ошибка при изменении пароля:', error)
          ElMessage.error('Ошибка при изменении пароля')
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
  <!-- Форма смены пароля -->
  <Form :rules="rules" @register="formRegister" :schema="formSchema" />
  <ElDivider />
  <!-- Кнопка сохранения -->
  <BaseButton type="primary" @click="save">Подтвердить изменение</BaseButton>
</template>
