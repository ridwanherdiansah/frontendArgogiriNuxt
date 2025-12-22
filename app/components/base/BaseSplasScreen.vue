<template>
  <div class="fixed inset-0 flex items-center justify-center bg-black text-white">
    <div class="text-center">
      <p class="text-lg font-semibold">Loading...</p>
      <p class="text-sm mt-2">{{ progres }}%</p>
    </div>
  </div>
</template>

<script lang="ts" setup>
defineProps<{
  progres: number
}>()
</script>
