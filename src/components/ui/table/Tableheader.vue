<template>
  <thead class="bg-primary-surface text-primary sticky top-0">
    <tr>
      <th v-if="withNo" class="flex">No</th>

      <th v-for="col in columns" :key="String(col.key)" class="align-top">
        <div class="flex items-start gap-1">
          <button v-if="col.isSorted" @click="$emit('sort', col.key)" class="flex">
            <span v-if="setting.sortBy === col.key">
              {{ setting.sortDir === 'desc' ? '↓' : '↑' }}
            </span>
            <span v-else>↕</span>
          </button>
          <span class="text-start">{{ col.name }}</span>
        </div>
      </th>

      <th v-if="showAction">Action</th>
    </tr>
  </thead>
</template>

<script setup lang="ts" generic="T">
import type { TTableSetting, TColumn } from './helper/type-table'

defineProps<{
  columns: TColumn<T>[]
  setting: TTableSetting<T>
  showAction: boolean
  withNo?: boolean
}>()

defineEmits<{
  (e: 'sort', key: keyof T): void
}>()
</script>
