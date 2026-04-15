<script setup lang="ts">
import BaseTable from '@/components/ui/table/BaseTable.vue'
import type { TColumn, TTableSetting } from '@/components/ui/table/helper/type-table'
import { onMounted, ref } from 'vue'

interface TData {
  id: string
  ps: string
  periode_iku: string
  description: string
  sst: string
  statement_iku: string
  indicator_iku: string
  target: string
}
interface TTableData {
  data: TData[]
  columns: TColumn<TData>[]
  setting: TTableSetting<TData>
  withNo: boolean
}

const listDummyData = [...Array(38)]?.map((_, i) => ({
  id: crypto.randomUUID(),
  ps: `0${i + 1}`,
  periode_iku: `202${i + 1}`,
  description:
    'Inflasi yang rendah dan stabil melalui pengendalian inflasi inti sebagai akuntabilitas BI',
  sst: 'Lorem Ipsum',
  statement_iku: 'Inflasi inti',
  indicator_iku: 'rejected',
  target: 'Target',
}))

const tableData = ref<TTableData>({
  data: [],
  columns: [
    { key: 'ps', name: 'PS', isSorted: true },
    { key: 'periode_iku', name: 'Periode IKU', isSorted: true, className:'!min-w-[7.5rem]' },
    { key: 'description', name: 'Deskripsi Nomor Program Strategis', className:'!min-w-[14.063rem]' },
    { key: 'sst', name: 'Keterkaitan dengan Lingkungan SST', className:'min-w-[10.125rem]'},
    { key: 'statement_iku', name: 'Statement IKU', className:'min-w-[12.313rem]'},
    { key: 'indicator_iku', name: 'Indikator IKU', className: 'min-w-[10rem]' },
    { key: 'target', name: 'Target' },
  ],
  setting: {
    currentPage: 1,
    itemsPerPage: 10,
    totalPage: 2,
    pagination: true,
  },
  withNo: true,
})

onMounted(() => {
  handleFetchData({ page: 0 })
})

const handleFetchData = async (params: { page: number }) => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 2000))
    tableData.value.data = listDummyData.slice(params.page * 10, params.page * 10 + 10)
  } catch (error) {}
}

const handleOnChangeTable = (payload: TTableSetting<TData>) => {
  tableData.value.setting = payload
  handleFetchData({ page: payload.currentPage - 1 })
}
</script>

<template>
  <div class="w-[79.688rem] p-4">
    <BaseTable v-bind="tableData" @change="handleOnChangeTable" />
  </div>
</template>

<style scoped></style>
