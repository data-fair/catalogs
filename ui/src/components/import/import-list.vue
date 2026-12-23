<template data-iframe-height>
  <v-row
    v-if="importsFetch.loading.value"
    class="d-flex align-stretch"
  >
    <v-col
      v-for="i in 4"
      :key="i"
      md="4"
      sm="6"
      cols="12"
      class="d-flex"
    >
      <v-skeleton-loader
        :class="$vuetify.theme.current.dark ? 'w-100' : 'w-100 skeleton'"
        type="heading"
      />
    </v-col>
  </v-row>

  <v-alert
    v-else-if="importsFetch.error.value"
    :text="getErrorMsg(importsFetch.error.value)"
    color="error"
    variant="outlined"
  />

  <df-layout-empty-state
    v-else-if="!importsFetch.data.value?.count"
    :btn-text="t('createImport')"
    :btn-to="`/catalogs/${catalogId}/imports/new`"
    :icon="mdiDownload"
    :no-data-text="t('noImports')"
    can-create
  />

  <template v-else-if="importsFetch.data.value">
    <h3 class="text-headline-small mt-0 mb-4">
      {{ t('nbImports', importsFetch.data.value.count) }}
    </h3>
    <v-row class="d-flex align-stretch">
      <v-col
        v-for="imp in importsFetch.data.value.results"
        :key="imp._id"
        md="4"
        sm="6"
        cols="12"
      >
        <import-card :imp="imp" />
      </v-col>
    </v-row>
  </template>
</template>

<i18n lang="yaml">
  en:
    createImport: Create an import
    nbImports: '{count} import | {count} imports'
    noImports: This catalog does not contain any imports

  fr:
    createImport: Créer un import
    nbImports: '{count} import | {count} imports'
    noImports: Ce catalogue ne contient pas encore d'import

</i18n>

<script setup lang="ts">
import type { Import } from '#api/types'
import { mdiDownload } from '@mdi/js'
import { getErrorMsg } from '@data-fair/lib-vue/ui-notif.js'

const { catalogId } = defineProps<{
  catalogId: string
}>()

const { t } = useI18n()
const session = useSession()
const importsFetch = useFetch<{ results: Import[], count: number }>(`${$apiPath}/imports`, {
  query: computed(() => ({
    showAll: session.state.user?.adminMode ? 'true' : undefined,
    catalogId
  })),
  notifError: false
})

</script>

<style scoped>
:deep(.v-expansion-panel-text__wrapper) {
  padding: 0;
}
</style>
