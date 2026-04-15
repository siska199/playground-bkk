<template>
  <div class="flex flex-row items-start gap-4 p-4">
    <Button><IconFileDownload /> Import STP</Button>
    <Button size="sm"> SIZE SMALL</Button>
    <Button variant="outline-primary"> <IconAddGroup class="mt-px" /> Comment</Button>
    <Button variant="outline" size="sm"> Cancel</Button>
    <Button size="sm"> Confirm And Send</Button>
    <Button size="sm"> <IconEye /></Button>
    <Button size="sm" shape="rounded" shadow="true" variant="solid-white"> <IconArrowLeft /></Button>
  </div>
</template>

<script setup lang="ts">
import { IconAddGroup, IconEye, IconFileDownload, IconArrowLeft } from '@/assets/icons'
import Button from '@/components/Button.vue'
</script>

<style scoped></style>
