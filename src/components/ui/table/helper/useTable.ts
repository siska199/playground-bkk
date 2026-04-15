import { computed } from 'vue'
import type { TTableSetting } from './type-table'

interface TUseTable<T> {
  setting: TTableSetting<T>
  emit: (e: 'change', payload: TTableSetting<T>) => void
  actionBtn?: Record<string, unknown>
}
export function useTable<T>(params: TUseTable<T>) {
  const { setting, emit, actionBtn } = params;

  const isShowAction = computed(() => {
    return !!(actionBtn && Object.keys(actionBtn).length)
  })

  const changePage = (page: number) => {
    emit('change', {
      ...setting,
      currentPage: page,
    })
  }

  const sortColumn = (key: keyof T) => {
    const sortDir = key !== setting.sortBy ? 'desc' : setting.sortDir === 'desc' ? 'asc' : 'desc'

    emit('change', {
      ...setting,
      sortBy: key,
      sortDir,
    })
  }

  return {
    isShowAction,
    changePage,
    sortColumn,
  }
}
