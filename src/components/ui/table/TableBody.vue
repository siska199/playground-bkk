<template>
  <tbody v-if="data.length">
    <tr v-for="(row, i) in data" :key="row.id">
      <td v-if="withNo">
        {{ rowNumber(i) }}
      </td>

      <td v-for="col in columns" :key="String(col.key)">
        <slot :name="String(col.key)" :row="row" :value="row[col.key]">
          <div :class="`${col.className}`" >{{ row[col.key] }}</div>
        </slot>
      </td>

      <td v-if="showAction">
        <div class="flex gap-2">
          <template v-for="(fn, key) in actionBtn" :key="key">
            <button @click="fn?.(row)">
              {{ key }}
            </button>
          </template>
        </div>
      </td>
    </tr>
  </tbody>
</template>

<script setup lang="ts" generic="T">
import type { TTableSetting, TColumn, WithId, TTableAction } from './helper/type-table'

const props = defineProps<{
  data: WithId<T>[]
  columns: TColumn<T>[]
  setting: TTableSetting<T>
  withNo?: boolean
  actionBtn?: TTableAction<T>
  showAction: boolean
}>()

const rowNumber = (index: number) => {
  const result = (props.setting.currentPage-1) * props.setting.itemsPerPage + index + 1;
  return result
}
</script>
