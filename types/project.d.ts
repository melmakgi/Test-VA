// Специфичные типы для проекта, которые будут доступны глобально
// Этот файл расширяет глобальное пространство имен

// Интерфейс информации о пользователе
interface UserInfo {
  id: number
  username: string
  realName: string
  phoneNumber: string
  email: string
  avatarUrl: string
  roleList: string[]
}

// Интерфейс формы смены пароля
interface PasswordForm {
  password: string
  newPassword: string
  newPassword2: string
}

// Пропсы для компонента UploadAvatar
interface UploadAvatarProps {
  url?: string
}

// Пропсы для компонента EditInfo
interface EditInfoProps {
  userInfo?: UserInfo
}