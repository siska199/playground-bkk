<template>
  <div class="flex mx-auto justify-center p-2 gap-3">
    <Button variant="outline" size="sm" @click.stop="emitChange(setting.currentPage - 1)">
      <IconKeyboardRight />
    </Button>
    <Button variant="outline-primary" size="sm" class="min-w-10! bg-info-surface flex justify-center items-center">
      {{ setting.currentPage }}
    </Button>
    <Button variant="outline" size="sm" @click.stop="emitChange(setting.currentPage + 1)">
      <IconKeyboardLeft />
    </Button>
  </div>
</template>

<script setup lang="ts" generic="T">
import { ref, watch } from 'vue'
import type { TTableSetting } from './helper/type-table'
import Button from '@/components/Button.vue'
import { IconKeyboardLeft, IconKeyboardRight } from '@/assets/icons'

const props = defineProps<{
  setting: TTableSetting<T>
}>()

const emit = defineEmits<{
  (e: 'change', page: number): void
}>()

const page = ref(props.setting.currentPage)

watch(
  () => props.setting.currentPage,
  (v) => (page.value = v),
)

const emitChange = (val: number) => {
  if (val >= 1 && val <= props.setting.totalPage) {
    emit('change', val)
  }
}
</script>
