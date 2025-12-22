<template>
  <UAlert :title="title" :description="message" />
</template>

<script lang="ts" setup>
const props = defineProps({
  title: { type: String, default: 'Alert' },
  message: { type: String, default: '' },
})
</script>
