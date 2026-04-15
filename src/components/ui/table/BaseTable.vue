<template>
  <div class=" rounded-lg w-full overflow-hidden container-table">
    <div class="relative overflow-y-auto ">
      <table class="w-full table-auto">
        <Tableheader
          :with-no="withNo"
          :columns="columns"
          :setting="setting"
          :show-action="isShowAction"
          @sort="sortColumn"
        />

        <TableBody
          :columns="columns"
          :data="data"
          :setting="setting"
          :with-no="withNo"
          :action-btn="actionBtn"
          :show-action="isShowAction"
        >
          <!-- expose slot for custom cell -->
          <template v-for="col in columns" #[col.key]="slotProps">
            <slot :name="String(col.key)" v-bind="slotProps" />
          </template>
        </TableBody>
      </table>

      <EmptyState :is-loading="isLoading" :data-length="data.length" />
    </div>

    <TablePagination
      v-if="setting.pagination"
      :setting="setting"
      @change="changePage"
    />
  </div>
</template>

<script setup lang="ts" generic="T">
import type { TColumn, TTableAction, TTableSetting, WithId } from './helper/type-table';
import { useTable } from './helper/useTable';
import Tableheader from './Tableheader.vue';
import TableBody from './TableBody.vue';
import TablePagination from './TablePagination.vue';


interface Props<T> {
  columns: TColumn<T>[]
  data: WithId<T>[]
  setting: TTableSetting<T>
  isLoading?: boolean
  withNo?: boolean
  actionBtn?: TTableAction<T>
}

const props = defineProps<Props<T>>()
const emit = defineEmits<{
  (e: 'change', payload: TTableSetting<T>): void
}>()

const { isShowAction, changePage, sortColumn } = useTable(
  {
    setting: props.setting,
    emit,
    actionBtn: props.actionBtn
  }
)
</script>

<style lang="css">
.container-table{
  box-shadow: 0px 2px 4px 0px #0000001F;
}
</style>