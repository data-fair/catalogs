<template data-iframe-height>
  <v-row
    v-if="publicationsStore.publicationsFetch.loading.value"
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
    v-else-if="publicationsStore.publicationsFetch.error.value"
    :text="getErrorMsg(publicationsStore.publicationsFetch.error.value)"
    color="error"
    variant="outlined"
  />
  <df-layout-empty-state
    v-else-if="!publicationsStore.count.value"
    :btn-text="t('createPublication')"
    :btn-to="`/catalogs/${catalogId}/publications/new`"
    :can-create="!!catalogId"
    :icon="mdiUpload"
    :no-data-text="catalogId ? t('noPublicationsFromCatalog') : t('noPublicationsFromDataset')"
  />
  <template v-else>
    <h3 class="text-headline-small mt-0 mb-4">
      {{ t('nbPublications', publicationsStore.count.value) }}
    </h3>
    <v-row class="d-flex align-stretch">
      <v-col
        v-for="publication in publicationsStore.publications.value"
        :key="publication._id"
        md="4"
        sm="6"
        cols="12"
      >
        <publication-card
          :publication="publication"
          :from-catalog="!!catalogId"
        />
      </v-col>
    </v-row>
  </template>
</template>

<i18n lang="yaml">
  en:
    createPublication: Create a publication
    nbPublications: 'No publications | 1 publication | {count} publications'
    noPublicationsFromDataset: This dataset is not yet published on any catalog
    noPublicationsFromCatalog: This catalog does not contain any publication yet

  fr:
    createPublication: Créer une publication
    nbPublications: 'Aucune publication | 1 publication | {count} publications'
    noPublicationsFromDataset: Ce jeu de données n'est publié sur aucun catalogue
    noPublicationsFromCatalog: Ce catalogue ne contient pas encore de publications

</i18n>

<script setup lang="ts">
import { mdiUpload } from '@mdi/js'
import { getErrorMsg } from '@data-fair/lib-vue/ui-notif.js'

// Used to filter the publications
const { catalogId, dataFairDatasetId } = defineProps<{
  catalogId?: string,
  dataFairDatasetId?: string
}>()

// Expose refresh method to parent component
defineExpose({ refresh: () => publicationsStore.refresh() })

const { t } = useI18n()
const publicationsStore = providePublicationsStore(catalogId, dataFairDatasetId)

</script>

<style scoped>
</style>
