<template>
  <v-app>
    <v-main>
      <RouterView />
      <df-ui-notif />
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { useFrameServer } from '@data-fair/lib-vue-agents'

useFrameServer('catalogs')

const session = useSession()
watchEffect(() => { document.documentElement.lang = session.lang.value ?? 'fr' })
</script>
