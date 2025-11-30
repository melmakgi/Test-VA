<script setup lang="ts">
import { ContentWrap } from '@/components/ContentWrap'
import { ref, unref } from 'vue'
import { ElDivider, ElImage, ElTag, ElTabPane, ElTabs, ElButton, ElMessage } from 'element-plus'
import defaultAvatar from '@/assets/imgs/avatar.jpg'
import UploadAvatar from './components/UploadAvatar.vue'
import { Dialog } from '@/components/Dialog'
import EditInfo from './components/EditInfo.vue'
import EditPassword from './components/EditPassword.vue'

// Локальное объявление типов для избежания проблем с импортами
type ComponentRef<T extends abstract new (...args: any) => any> = InstanceType<T> | null

interface UserInfo {
  id: number
  username: string
  realName: string
  phoneNumber: string
  email: string
  avatarUrl: string
  roleList: string[]
}

// Реактивная переменная для хранения информации о пользователе
const userInfo = ref<UserInfo>()

// Функция для получения данных пользователя (заглушка)
const fetchDetailUserApi = async (): Promise<void> => {
  // TODO: Заменить на реальный API вызов
  const data: UserInfo = {
    id: 1,
    username: 'admin',
    realName: 'Администратор',
    phoneNumber: '18888888888',
    email: '502431556@qq.com',
    avatarUrl: '',
    roleList: ['Супер администратор']
  }
  userInfo.value = data
}

// Загрузка данных пользователя при инициализации компонента
fetchDetailUserApi()

// Активная вкладка
const activeName = ref('first')

// Видимость диалога изменения аватара
const dialogVisible = ref(false)

// Ссылка на компонент загрузки аватара
const uploadAvatarRef = ref<ComponentRef<typeof UploadAvatar>>()

// Состояние загрузки для кнопки сохранения
const avatarLoading = ref(false)

// Функция сохранения нового аватара
const saveAvatar = async (): Promise<void> => {
  try {
    avatarLoading.value = true
    // Получение base64 строки обрезанного изображения
    const base64 = unref(uploadAvatarRef)?.getBase64()
    console.log('Base64 изображения:', base64)

    // TODO: Реализовать вызов API для сохранения аватара
    // await updateUserAvatarApi(base64)

    // Обновление данных пользователя после успешного сохранения
    fetchDetailUserApi()
    ElMessage.success('Аватар успешно обновлен')
    dialogVisible.value = false
  } catch (error) {
    console.error('Ошибка при сохранении аватара:', error)
    ElMessage.error('Ошибка при обновлении аватара')
  } finally {
    avatarLoading.value = false
  }
}
</script>

<template>
  <div class="flex w-100% h-100%">
    <!-- Левая панель - информация о пользователе -->
    <ContentWrap title="Личная информация" class="w-400px">
      <div class="flex justify-center items-center">
        <!-- Контейнер аватара с обработчиком клика для открытия диалога -->
        <div
          class="avatar w-[150px] h-[150px] relative cursor-pointer"
          @click="dialogVisible = true"
        >
          <ElImage
            class="w-[150px] h-[150px] rounded-full"
            :src="userInfo?.avatarUrl || defaultAvatar"
            fit="fill"
          />
        </div>
      </div>
      <ElDivider />
      <div class="flex justify-between items-center">
        <div>Имя пользователя:</div>
        <div>{{ userInfo?.username }}</div>
      </div>
      <ElDivider />
      <div class="flex justify-between items-center">
        <div>Реальное имя:</div>
        <div>{{ userInfo?.realName }}</div>
      </div>
      <ElDivider />
      <div class="flex justify-between items-center">
        <div>Номер телефона:</div>
        <div>{{ userInfo?.phoneNumber ?? '-' }}</div>
      </div>
      <ElDivider />
      <div class="flex justify-between items-center">
        <div>Email:</div>
        <div>{{ userInfo?.email ?? '-' }}</div>
      </div>
      <ElDivider />
      <div class="flex justify-between items-center">
        <div>Роли:</div>
        <div>
          <template v-if="userInfo?.roleList?.length">
            <ElTag v-for="item in userInfo?.roleList || []" :key="item" class="ml-2 mb-w">
              {{ item }}
            </ElTag>
          </template>
          <template v-else>-</template>
        </div>
      </div>
      <ElDivider />
    </ContentWrap>

    <!-- Правая панель - настройки -->
    <ContentWrap title="Основные настройки" class="flex-[3] ml-20px">
      <ElTabs v-model="activeName">
        <ElTabPane label="Основная информация" name="first">
          <EditInfo :user-info="userInfo" />
        </ElTabPane>
        <ElTabPane label="Смена пароля" name="second">
          <EditPassword />
        </ElTabPane>
      </ElTabs>
    </ContentWrap>
  </div>

  <!-- Диалог изменения аватара -->
  <Dialog v-model="dialogVisible" title="Изменение аватара" width="800px">
    <UploadAvatar ref="uploadAvatarRef" :url="userInfo?.avatarUrl || defaultAvatar" />

    <template #footer>
      <ElButton type="primary" :loading="avatarLoading" @click="saveAvatar"> Сохранить </ElButton>
      <ElButton @click="dialogVisible = false">Закрыть</ElButton>
    </template>
  </Dialog>
</template>

<style lang="less" scoped>
.avatar {
  position: relative;

  &::after {
    position: absolute;
    top: 0;
    left: 0;
    display: flex;
    width: 100%;
    height: 100%;
    font-size: 50px;
    color: #fff;
    background-color: rgb(0 0 0 / 40%);
    border-radius: 50%;
    content: '+';
    opacity: 0;
    justify-content: center;
    align-items: center;
  }

  &:hover {
    &::after {
      opacity: 1;
    }
  }
}
</style>
