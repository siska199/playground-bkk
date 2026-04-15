export type WithId<T> = T & { id: string | number }

export interface TColumn<T, K extends keyof T = keyof T> {
  key: K
  name: string
  className?: string
  isSorted?: boolean
}

export interface TTableSetting<T> {
  currentPage: number
  itemsPerPage: number
  totalPage: number
  sortBy?: keyof T
  sortDir?: 'asc' | 'desc'
  pagination?: boolean
}

export type TTableAction<T> = {
  view?: (data: T) => void
  edit?: (data: T) => void
  delete?: (data: T) => void
}
