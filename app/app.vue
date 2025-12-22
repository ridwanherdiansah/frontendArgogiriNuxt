<template>
  <div class="max-w-[500px] mx-auto mt-20">
    <!-- splash screen  -->
    <BaseSplasScreen
      v-if="isLoadingGetData && !route.path.startsWith('/auth')"
      :progres="progres"
    />

    <NuxtPage />
  </div>
</template>

<script lang="ts" setup>
import BaseSplasScreen from './components/base/BaseSplasScreen.vue'
import { useCookieHelper } from '~/composables/useCookieHelper'
import { useBoosData } from './composables/useBoosData'

const isLoadingGetData = ref(true)
const progres = ref(0)
const route = useRoute()

onMounted(async () => {
  const { getIdentifier } = useCookieHelper()

  try {
    const identifier = getIdentifier()

    if (!identifier) {
      await navigateTo('/auth/login')
      return
    }

    isLoadingGetData.value = true
    progres.value = 0

    const success = await Promise.race([
      useBoosData((done, total) => {
        progres.value = Math.round((done / total) * 100)
      }),
      new Promise<boolean>(resolve => setTimeout(() => resolve(false), 8000)),
    ])

    if (!success) {
      await navigateTo('/auth/login')
    }
  } catch (e) {
    console.error('boot error', e)
    await navigateTo('/auth/login')
  } finally {
    isLoadingGetData.value = false
  }
})
</script>
