// Типы для проекта - экспортируемые типы для использования в компонентах

// Тип для ссылок на компоненты Vue
export type ComponentRef<T extends abstract new (...args: any) => any> = InstanceType<T> | null

// Интерфейс информации о пользователе
export interface UserInfo {
  id: number
  username: string
  realName: string
  phoneNumber: string
  email: string
  avatarUrl: string
  roleList: string[]
}

// Интерфейс формы смены пароля
export interface PasswordForm {
  password: string
  newPassword: string
  newPassword2: string
}

// Пропсы для компонента UploadAvatar
export interface UploadAvatarProps {
  url?: string
}

// Пропсы для компонента EditInfo
export interface EditInfoProps {
  userInfo?: UserInfo
}