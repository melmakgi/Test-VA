// Импорты типов из element-plus и других библиотек
import {
  AutocompleteProps,
  InputNumberProps,
  CascaderProps,
  CascaderNode,
  CascaderValue,
  SwitchProps,
  ComponentSize,
  InputProps,
  RateProps,
  ColorPickerProps,
  TransferProps,
  RadioGroupProps,
  RadioButtonProps,
  CheckboxGroupProps,
  DividerProps,
  DatePickerProps,
  FormItemProps as ElFormItemProps,
  FormProps as ElFormProps,
  SelectProps, // Заменяем ISelectProps на SelectProps (актуальное имя в element-plus 2.11.9)
  UploadProps
} from 'element-plus'
import { IEditorConfig } from '@wangeditor/editor'
import { JsonEditorProps } from '@/components/JsonEditor'
import { IAgreeProps } from '@/components/IAgree'
import { CSSProperties } from 'vue'

// Интерфейс для плейсхолдеров в различных компонентах ввода
export interface PlaceholderModel {
  placeholder?: string
  startPlaceholder?: string
  endPlaceholder?: string
  rangeSeparator?: string
}

// Перечисление с именами компонентов, используемых в форме
export enum ComponentNameEnum {
  RADIO_GROUP = 'RadioGroup',
  RADIO_BUTTON = 'RadioButton',
  CHECKBOX_GROUP = 'CheckboxGroup',
  CHECKBOX_BUTTON = 'CheckboxButton',
  INPUT = 'Input',
  AUTOCOMPLETE = 'Autocomplete',
  INPUT_NUMBER = 'InputNumber',
  SELECT = 'Select',
  CASCADER = 'Cascader',
  SWITCH = 'Switch',
  SLIDER = 'Slider',
  TIME_PICKER = 'TimePicker',
  DATE_PICKER = 'DatePicker',
  RATE = 'Rate',
  COLOR_PICKER = 'ColorPicker',
  TRANSFER = 'Transfer',
  DIVIDER = 'Divider',
  TIME_SELECT = 'TimeSelect',
  SELECT_V2 = 'SelectV2',
  INPUT_PASSWORD = 'InputPassword',
  EDITOR = 'Editor',
  TREE_SELECT = 'TreeSelect',
  UPLOAD = 'Upload',
  JSON_EDITOR = 'JsonEditor',
  ICON_PICKER = 'IconPicker',
  I_AGREE = 'IAgree'
}

// Тип для преобразования имен компонентов в CamelCase
type CamelCaseComponentName = keyof typeof ComponentNameEnum extends infer K
  ? K extends string
    ? K extends `${infer A}_${infer B}`
      ? `${Capitalize<Lowercase<A>>}${Capitalize<Lowercase<B>>}`
      : Capitalize<Lowercase<K>>
    : never
  : never

// Экспортируем тип ComponentName, который представляет собой CamelCase имена компонентов
export type ComponentName = CamelCaseComponentName

// Интерфейс для свойств компонента InputPassword
export interface InputPasswordComponentProps {
  strength?: boolean // Показывать индикатор сложности пароля
  style?: CSSProperties // CSS стили
}

// Интерфейс для свойств компонента Input
export interface InputComponentProps extends Partial<InputProps> {
  rows?: number // Количество строк для текстовой области
  on?: {
    // Обработчики событий
    blur?: (event: FocusEvent) => void
    focus?: (event: FocusEvent) => void
    change?: (value: string | number) => void
    clear?: () => void
    input?: (value: string | number) => void
  }
  slots?: {
    // Слоты для кастомного рендеринга
    prefix?: (...args: any[]) => JSX.Element | null
    suffix?: (...args: any[]) => JSX.Element | null
    prepend?: (...args: any[]) => JSX.Element | null
    append?: (...args: any[]) => JSX.Element | null
  }
  style?: CSSProperties // CSS стили
}

// Интерфейс для свойств компонента Autocomplete
export interface AutocompleteComponentProps extends Partial<AutocompleteProps> {
  on?: {
    // Обработчики событий
    select?: (item: any) => void
    change?: (value: string | number) => void
  }
  slots?: {
    // Слоты для кастомного рендеринга
    default?: (...args: any[]) => JSX.Element | null
    prefix?: (...args: any[]) => JSX.Element | null
    suffix?: (...args: any[]) => JSX.Element | null
    prepend?: (...args: any[]) => JSX.Element | null
    append?: (...args: any[]) => JSX.Element | null
  }
  style?: CSSProperties // CSS стили
}

// Интерфейс для свойств компонента InputNumber
export interface InputNumberComponentProps extends Partial<InputNumberProps> {
  on?: {
    // Обработчики событий
    change?: (currentValue: number | undefined, oldValue: number | undefined) => void
    blur?: (event: FocusEvent) => void
    focus?: (event: FocusEvent) => void
  }
  style?: CSSProperties // CSS стили
}

// Интерфейс для опции в компоненте Select
export interface SelectOption {
  label?: string // Отображаемый текст
  disabled?: boolean // Отключена ли опция
  value?: any // Значение опции
  key?: string | number // Ключ опции
  options?: SelectOption[] // Вложенные опции для групп
  [key: string]: any // Дополнительные свойства
}

// Интерфейс для свойств компонента Select (используем SelectProps вместо ISelectProps)
export interface SelectComponentProps extends Omit<Partial<SelectProps>, 'options'> {
  /**
   * Алиасы полей для данных
   */
  props?: {
    key?: string
    value?: string
    label?: string
    children?: string
  }
  on?: {
    // Обработчики событий
    change?: (value: string | number | boolean | object) => void
    visibleChange?: (visible: boolean) => void
    removeTag?: (tag: any) => void
    clear?: () => void
    blur?: (event: FocusEvent) => void
    focus?: (event: FocusEvent) => void
  }
  slots?: {
    // Слоты для кастомного рендеринга
    default?: (options: SelectOption[]) => JSX.Element[] | null
    optionGroupDefault?: (item: SelectOption) => JSX.Element
    optionDefault?: (option: SelectOption) => JSX.Element | null
    prefix?: (...args: any[]) => JSX.Element | null
    empty?: (...args: any[]) => JSX.Element | null
  }
  options?: SelectOption[] // Массив опций
  style?: CSSProperties // CSS стили
}

// Интерфейс для свойств компонента SelectV2
export interface SelectV2ComponentProps {
  multiple?: boolean // Множественный выбор
  disabled?: boolean // Отключен ли компонент
  valueKey?: string // Ключ значения
  size?: ComponentSize // Размер компонента
  clearable?: boolean // Возможность очистки
  clearIcon?: string | JSX.Element | null // Иконка очистки
  collapseTags?: boolean // Сворачивать ли теги
  multipleLimit?: number // Лимит множественного выбора
  name?: string // Имя поля
  effect?: string // Эффект появления
  autocomplete?: string // Автозаполнение
  placeholder?: string // Плейсхолдер
  filterable?: boolean // Возможность фильтрации
  allowCreate?: boolean // Разрешить создание новых опций
  reserveKeyword?: boolean // Сохранять ключевое слово
  noDataText?: string // Текст при отсутствии данных
  popperClass?: string // CSS класс для выпадающего списка
  teleported?: boolean // Телепортировать ли поппер
  persistent?: boolean // Постоянный поппер
  popperOptions?: any // Опции поппера
  automaticDropdown?: boolean // Автоматическое открытие dropdown
  height?: number // Высота
  scrollbarAlwaysOn?: boolean // Всегда показывать скроллбар
  remote?: boolean // Удаленная загрузка данных
  remoteMethod?: (query: string) => void // Метод удаленной загрузки
  validateEvent?: boolean // Валидация события
  placement?: AutocompleteProps['placement'] // Позиционирование
  collapseTagsTooltip?: boolean // Показывать тултип для свернутых тегов
  on?: {
    // Обработчики событий
    change?: (value: string | number | boolean | object) => void
    visibleChange?: (visible: boolean) => void
    removeTag?: (tag: any) => void
    clear?: () => void
    blur?: (event: FocusEvent) => void
    focus?: (event: FocusEvent) => void
  }
  options?: SelectOption[] // Массив опций
  slots?: {
    // Слоты для кастомного рендеринга
    default?: (option: SelectOption) => JSX.Element | null
  }
  style?: CSSProperties // CSS стили
}

// Интерфейс для свойств компонента Cascader
export interface CascaderComponentProps {
  options?: Record<string, unknown>[] // Опции каскадного выбора
  props?: CascaderProps // Свойства каскадера
  size?: ComponentSize // Размер компонента
  placeholder?: string // Плейсхолдер
  disabled?: boolean // Отключен ли компонент
  clearable?: boolean // Возможность очистки
  showAllLevels?: boolean // Показывать все уровни
  collapseTags?: boolean // Сворачивать теги
  collapseTagsTooltip?: boolean // Показывать тултип для свернутых тегов
  separator?: string // Разделитель
  filterable?: boolean // Возможность фильтрации
  filterMethod?: (node: CascaderNode, keyword: string) => boolean // Метод фильтрации
  debounce?: number // Задержка для фильтрации
  beforeFilter?: (value: string) => boolean // Функция перед фильтрацией
  popperClass?: string // CSS класс поппера
  teleported?: boolean // Телепортировать ли поппер
  tagType?: any // Тип тега
  validateEvent?: boolean // Валидация события
  on?: {
    // Обработчики событий
    change?: (value: CascaderValue) => void
    expandChange?: (value: CascaderValue) => void
    blur?: (event: FocusEvent) => void
    focus?: (event: FocusEvent) => void
    visibleChange?: (value: boolean) => void
    removeTag?: (value: CascaderNode['valueByOption']) => void
  }
  slots?: {
    // Слоты для кастомного рендеринга
    default?: (...args: any[]) => JSX.Element | null
    empty?: (...args: any[]) => JSX.Element | null
  }
  style?: CSSProperties // CSS стили
}

// Интерфейс для свойств компонента Switch
export interface SwitchComponentProps extends Partial<SwitchProps> {
  on?: {
    // Обработчики событий
    change?: (value: boolean | string | number) => void
  }
  style?: CSSProperties // CSS стили
}

// Интерфейс для свойств компонента Rate
export interface RateComponentProps extends Partial<RateProps> {
  on?: {
    // Обработчики событий
    change?: (value: number) => void
  }
  style?: CSSProperties // CSS стили
}

// Интерфейс для свойств компонента ColorPicker
export interface ColorPickerComponentProps extends Partial<ColorPickerProps> {
  on?: {
    // Обработчики событий
    change?: (value: string) => void
    activeChange?: (value: string) => void
  }
  style?: CSSProperties // CSS стили
}

// Интерфейс для свойств компонента Transfer
export interface TransferComponentProps extends Partial<TransferProps> {
  on?: {
    // Обработчики событий
    change?: (
      value: number | string,
      direction: 'left' | 'right',
      movedKeys: string[] | number[]
    ) => void
    leftCheckChange?: (value: any[]) => void
    rightCheckChange?: (value: any[]) => void
  }
  slots?: {
    // Слоты для кастомного рендеринга
    default?: (...args: any[]) => JSX.Element | null
    leftFooter?: (...args: any[]) => JSX.Element | null
    rightFooter?: (...args: any[]) => JSX.Element | null
  }
  style?: CSSProperties // CSS стили
}

// Интерфейс для опции в компоненте Radio
export interface RadioOption {
  label?: string // Отображаемый текст
  value?: string | number | boolean // Значение опции
  disabled?: boolean // Отключена ли опция
  border?: boolean // Показывать границу
  size?: ComponentSize // Размер
  name?: string // Имя группы
  [key: string]: any // Дополнительные свойства
}

// Интерфейс для свойств компонента RadioGroup
export interface RadioGroupComponentProps extends Partial<RadioGroupProps> {
  options?: RadioOption[] // Массив опций
  /**
   * Алиасы полей для данных
   */
  props?: {
    label?: string
    value?: string
    disabled?: string
  }
  on?: {
    // Обработчики событий
    change?: (value: string | number | boolean) => void
  }
  slots?: {
    // Слоты для кастомного рендеринга
    default?: (...args: any[]) => JSX.Element[] | null
  }
  style?: CSSProperties // CSS стили
}

// Интерфейс для свойств компонента RadioButton
export interface RadioButtonComponentProps extends Partial<RadioButtonProps> {
  options?: RadioOption[] // Массив опций
  /**
   * Алиасы полей для данных
   */
  props?: {
    label?: string
    value?: string
    disabled?: string
  }
  on?: {
    // Обработчики событий
    change?: (value: string | number | boolean) => void
  }
  slots?: {
    // Слоты для кастомного рендеринга
    default?: (...args: any[]) => JSX.Element[] | null
  }
  style?: CSSProperties // CSS стили
}

// Интерфейс для опции в компоненте Checkbox
export interface CheckboxOption {
  label?: string // Отображаемый текст
  value?: string | number | boolean // Значение опции
  disabled?: boolean // Отключена ли опция
  trueLabel?: string | number // Значение при включении
  falseLabel?: string | number // Значение при выключении
  border?: boolean // Показывать границу
  size?: ComponentSize // Размер
  name?: string // Имя
  checked?: boolean // Выбрано ли
  indeterminate?: boolean // Неопределенное состояние
  validateEvent?: boolean // Валидация события
  tabindex?: number | string // Таб-индекс
  id?: string // ID
  controls?: boolean // Элементы управления
  [key: string]: any // Дополнительные свойства
}

// Интерфейс для свойств компонента CheckboxGroup
export interface CheckboxGroupComponentProps extends Partial<CheckboxGroupProps> {
  options?: CheckboxOption[] // Массив опций
  /**
   * Алиасы полей для данных
   */
  props?: {
    label?: string
    value?: string
    disabled?: string
  }
  on?: {
    // Обработчики событий
    change?: (value: string | number | boolean) => void
  }
  slots?: {
    // Слоты для кастомного рендеринга
    default?: (...args: any[]) => JSX.Element[] | null
  }
  style?: CSSProperties // CSS стили
}

// Интерфейс для свойств компонента Divider
export interface DividerComponentProps extends Partial<DividerProps> {
  on?: {
    // Обработчики событий
    change?: (value: number) => void
    input?: (value: number) => void
  }
  style?: CSSProperties // CSS стили
}

// Интерфейс для свойств компонента DatePicker
export interface DatePickerComponentProps extends Partial<DatePickerProps> {
  on?: {
    // Обработчики событий
    change?: (value: string | Date | number | string[]) => void
    blur?: (event: FocusEvent) => void
    focus?: (event: FocusEvent) => void
    calendarChange?: (val: [Date, Date]) => void
    panelChange?: (date: any, mode: any, view: any) => void
    visibleChange?: (visibility: boolean) => void
  }
  slots?: {
    // Слоты для кастомного рендеринга
    default?: (...args: any[]) => JSX.Element | null
    rangeSeparator?: (...args: any[]) => JSX.Element | null
  }
  style?: CSSProperties // CSS стили
}

// Интерфейс для свойств компонента DateTimePicker
export interface DateTimePickerComponentProps {
  readonly?: boolean // Только для чтения
  disabled?: boolean // Отключен
  editable?: boolean // Редактируемый
  clearable?: boolean // Возможность очистки
  size?: ComponentSize // Размер
  placeholder?: string // Плейсхолдер
  startPlaceholder?: string // Плейсхолдер начала
  endPlaceholder?: string // Плейсхолдер конца
  timeArrowControl?: boolean // Управление стрелками времени
  type?: 'year' | 'month' | 'date' | 'datetime' | 'datetimerange' | 'daterange' | 'week' // Тип пикера
  format?: string // Формат отображения
  popperClass?: string // CSS класс поппера
  rangeSeparator?: string // Разделитель диапазона
  defaultValue?: Date | [Date, Date] // Значение по умолчанию
  defaultTime?: Date | [Date, Date] // Время по умолчанию
  valueFormat?: string // Формат значения
  id?: string // ID
  name?: string // Имя
  unlinkPanels?: boolean // Разъединенные панели
  prefixIcon?: string | JSX.Element // Иконка префикса
  clearIcon?: string | JSX.Element // Иконка очистки
  shortcuts?: Array<{ text: string; value: Date | Function }> // Горячие клавиши
  disabledDate?: (date: Date) => boolean // Отключенные даты
  cellClassName?: string | ((date: Date) => string | undefined) // CSS класс ячейки
  teleported?: boolean // Телепортировать
  on?: {
    // Обработчики событий
    change?: (value: string | Date | number | string[]) => void
    blur?: (event: FocusEvent) => void
    focus?: (event: FocusEvent) => void
    calendarChange?: (val: [Date, Date]) => void
    visibleChange?: (visibility: boolean) => void
  }
  slots?: {
    // Слоты для кастомного рендеринга
    default?: (...args: any[]) => JSX.Element | null
    rangeSeparator?: (...args: any[]) => JSX.Element | null
  }
  style?: CSSProperties // CSS стили
}

// Интерфейс для свойств компонента TimePicker
export interface TimePickerComponentProps {
  readonly?: boolean // Только для чтения
  disabled?: boolean // Отключен
  editable?: boolean // Редактируемый
  clearable?: boolean // Возможность очистки
  size?: ComponentSize // Размер
  placeholder?: string // Плейсхолдер
  startPlaceholder?: string // Плейсхолдер начала
  endPlaceholder?: string // Плейсхолдер конца
  isRange?: boolean // Диапазонный выбор
  arrowControl?: boolean // Управление стрелками
  popperClass?: string // CSS класс поппера
  rangeSeparator?: string // Разделитель диапазона
  format?: string // Формат
  defaultValue?: Date | [Date, Date] // Значение по умолчанию
  id?: string // ID
  name?: string // Имя
  label?: string // Метка
  prefixIcon?: string | JSX.Element // Иконка префикса
  clearIcon?: string | JSX.Element // Иконка очистки
  disabledHours?: (role: string, comparingDate?: any) => number[] // Отключенные часы
  disabledMinutes?: (hour: number, role: string, comparingDate?: any) => number[] // Отключенные минуты
  disabledSeconds?: (hour: number, minute: number, role: string, comparingDate?: any) => number[] // Отключенные секунды
  teleported?: boolean // Телепортировать
  tabindex?: number | string // Таб-индекс
  on?: {
    // Обработчики событий
    change: (
      val: number | string | Date | [number, number] | [string, string] | [Date, Date]
    ) => void
    blur?: (event: FocusEvent) => void
    focus?: (event: FocusEvent) => void
    visibleChange?: (visibility: boolean) => void
  }
  style?: CSSProperties // CSS стили
}

// Интерфейс для свойств компонента TimeSelect
export interface TimeSelectComponentProps {
  disabled?: boolean // Отключен
  editable?: boolean // Редактируемый
  clearable?: boolean // Возможность очистки
  size?: ComponentSize // Размер
  placeholder?: string // Плейсхолдер
  name?: string // Имя
  effect?: string // Эффект
  prefixIcon?: string | JSX.Element // Иконка префикса
  clearIcon?: string | JSX.Element // Иконка очистки
  start?: string // Начальное время
  end?: string // Конечное время
  step?: string // Шаг
  minTime?: string // Минимальное время
  maxTime?: string // Максимальное время
  format?: string // Формат
  on?: {
    // Обработчики событий
    change?: (val: string) => void
    blur?: (event: FocusEvent) => void
    focus?: (event: FocusEvent) => void
  }
  style?: CSSProperties // CSS стили
}

// Интерфейс для свойств компонента Editor
export interface EditorComponentProps {
  editorConfig?: IEditorConfig // Конфигурация редактора
  style?: CSSProperties // CSS стили
}

// Интерфейс для свойств колонки (Col) в сетке
export interface ColProps {
  span?: number // Основной размер
  xs?: number // Extra small
  sm?: number // Small
  md?: number // Medium
  lg?: number // Large
  xl?: number // Extra large
  tag?: string // HTML тег
}

// Интерфейс для установки значений в форме
export interface FormSetProps {
  field: string // Поле
  path: string // Путь
  value: any // Значение
}

// Интерфейс для свойств FormItem (элемент формы)
export interface FormItemProps extends Partial<ElFormItemProps> {
  style?: CSSProperties // CSS стили
  slots?: {
    // Слоты для кастомного рендеринга
    default?: (...args: any[]) => JSX.Element | null
    label?: (...args: any[]) => JSX.Element | null
    error?: (...args: any[]) => JSX.Element | null
  }
}

// Интерфейс для свойств компонента Upload
export interface UploadComponentProps extends Partial<UploadProps> {
  slots?: {
    // Слоты для кастомного рендеринга
    default?: (...args: any[]) => JSX.Element | null
    trigger?: (...args: any[]) => JSX.Element | null
    tip?: (...args: any[]) => JSX.Element | null
    file?: (...args: any[]) => JSX.Element | null
  }
  style?: CSSProperties // CSS стили
}

// Интерфейс для свойств компонента TreeSelect
export interface TreeSelectComponentProps extends Omit<
  Partial<SelectComponentProps>,
  'props' | 'on' | 'slots'
> {
  data?: any[] // Данные дерева
  emptyText?: string // Текст при пустом дереве
  nodeKey?: string // Ключ узла
  props?: {
    // Конфигурация полей данных
    children?: string
    label?: string | ((...args: any[]) => string)
    disabled?: string | ((...args: any[]) => string)
    isLeaf?: string | ((...args: any[]) => string)
    class?: string | ((...args: any[]) => string)
  }
  renderAfterExpand?: boolean // Рендерить после раскрытия
  load?: (...args: any[]) => Promise<any> // Функция загрузки данных
  renderContent?: (...args: any[]) => JSX.Element | null // Функция рендеринга содержимого
  highlightCurrent?: boolean // Подсвечивать текущий узел
  defaultExpandAll?: boolean // Раскрыть все узлы по умолчанию
  expandOnClickNode?: boolean // Раскрывать по клику на узел
  checkOnClickNode?: boolean // Выделять по клику на узел
  autoExpandParent?: boolean // Автоматически раскрывать родительские узлы
  defaultExpandedKeys?: any[] // Ключи раскрытых узлов по умолчанию
  showCheckbox?: boolean // Показывать чекбоксы
  checkStrictly?: boolean // Строгая проверка
  defaultCheckedKeys?: any[] // Ключи выбранных узлов по умолчанию
  currentNodeKey?: string | number // Ключ текущего узла
  filterNodeMethod?: (...args: any[]) => boolean // Метод фильтрации узлов
  accordion?: boolean // Режим аккордеона
  indent?: number // Отступ
  icon?: string | ((...args: any[]) => JSX.Element | null) // Иконка
  lazy?: boolean // Ленивая загрузка
  draggable?: boolean // Возможность перетаскивания
  allowDrag?: (...args: any[]) => boolean // Разрешить перетаскивание
  allowDrop?: (...args: any[]) => boolean // Разрешить принятие перетаскивания
  on?: {
    // Обработчики событий
    change?: (value: string | number | boolean | object) => void
    visibleChange?: (visible: boolean) => void
    removeTag?: (tag: any) => void
    clear?: () => void
    blur?: (event: FocusEvent) => void
    focus?: (event: FocusEvent) => void
    nodeClick?: (...args: any[]) => void
    nodeContextMenu?: (...args: any[]) => void
    checkChange?: (...args: any[]) => void
    check?: (...args: any[]) => void
    currentChange?: (...args: any[]) => void
    nodeExpand?: (...args: any[]) => void
    nodeCollapse?: (...args: any[]) => void
    nodeDragStart?: (...args: any[]) => void
    nodeDragEnter?: (...args: any[]) => void
    nodeDragLeave?: (...args: any[]) => void
    nodeDragOver?: (...args: any[]) => void
    nodeDragEnd?: (...args: any[]) => void
    nodeDrop?: (...args: any[]) => void
  }
  slots?: {
    // Слоты для кастомного рендеринга
    default?: (...args: any[]) => JSX.Element | null
    optionGroupDefault?: (item: SelectOption) => JSX.Element
    optionDefault?: (option: SelectOption) => JSX.Element | null
    prefix?: (...args: any[]) => JSX.Element | null
    empty?: (...args: any[]) => JSX.Element | null
  }
  style?: CSSProperties // CSS стили
}

// Основной интерфейс для схемы формы
export interface FormSchema {
  /**
   * Уникальный идентификатор поля
   */
  field: string

  /**
   * Заголовок поля
   */
  label?: string

  /**
   * Свойства колонки для сетки
   */
  colProps?: ColProps

  /**
   * Свойства компонента формы
   */
  componentProps?:
    | InputComponentProps
    | AutocompleteComponentProps
    | InputNumberComponentProps
    | SelectComponentProps
    | SelectV2ComponentProps
    | CascaderComponentProps
    | SwitchComponentProps
    | RateComponentProps
    | ColorPickerComponentProps
    | TransferComponentProps
    | RadioGroupComponentProps
    | RadioButtonComponentProps
    | DividerComponentProps
    | DatePickerComponentProps
    | DateTimePickerComponentProps
    | TimePickerComponentProps
    | InputPasswordComponentProps
    | TreeSelectComponentProps
    | UploadComponentProps
    | JsonEditorProps
    | IAgreeProps
    | any

  /**
   * Свойства элемента формы
   */
  formItemProps?: FormItemProps

  /**
   * Имя компонента для рендеринга
   */
  component?: ComponentName

  /**
   * Начальное значение
   */
  value?: any

  /**
   * Удалить поле (аналогично v-if)
   */
  remove?: boolean

  /**
   * Скрыть поле (аналогично v-show)
   */
  hidden?: boolean

  /**
   * API для удаленной загрузки опций
   */
  optionApi?: any
}

// Интерфейс для свойств формы
export interface FormProps extends Partial<ElFormProps> {
  schema?: FormSchema[] // Схема формы
  isCol?: boolean // Использовать ли сетку колонок
  model?: Recordable // Модель данных
  autoSetPlaceholder?: boolean // Автоматически устанавливать плейсхолдер
  isCustom?: boolean // Кастомная ли форма
  [key: string]: any // Дополнительные свойства
}
