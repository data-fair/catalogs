<template>
  <df-layout-fetch-error
    v-if="session.state.accountRole !== 'admin' && !session.state.user.adminMode"
    :error="{ statusCode: 403 }"
  />
  <v-container
    v-else
    style="min-height:500px"
    data-iframe-height
  >
    <!-- Skeleton loader-->
    <v-row
      v-if="catalogsFetch.loading.value || pluginsFetch.loading.value"
      class="d-flex align-stretch"
    >
      <v-col
        v-for="i in 9"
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
    <!-- List fetch failed -->
    <df-layout-fetch-error
      v-else-if="catalogsFetch.error.value"
      :error="catalogsFetch.error.value"
    >
      <template #actions>
        <v-btn
          :prepend-icon="mdiRefresh"
          color="primary"
          variant="flat"
          @click="catalogsFetch.refresh()"
        >
          {{ t('retry') }}
        </v-btn>
      </template>
    </df-layout-fetch-error>
    <!-- No catalogs created -->
    <df-layout-empty-state
      v-else-if="!catalogsFetch.data.value?.results.length"
      :can-create="session.state.accountRole === 'admin' || !!session.state.user.adminMode"
      :icon="mdiTransitConnection"
      :no-data-text="t('noCatalogsCreated')"
      :btn-text="t('createCatalog')"
      btn-to="/catalogs/new"
    />
    <!-- No catalogs displayed (filters) -->
    <df-layout-empty-state
      v-else-if="!displayCatalogs.length"
      :no-result-text="t('noCatalogsDisplayed')"
      has-search
    />
    <!-- List of catalogs -->
    <template v-else>
      <v-row class="d-flex align-stretch">
        <v-col
          v-for="catalog in displayCatalogs"
          :key="catalog._id"
          md="4"
          sm="6"
          cols="12"
        >
          <catalog-card
            :catalog="catalog"
            :plugin="pluginsList.find(p => p.id === catalog.plugin)"
            :show-owner="showAll || !!(catalog.owner.department && !session.state.account.department)"
          />
        </v-col>
      </v-row>
    </template>
    <df-navigation-right v-if="catalogsFetch.data.value && getAccountRole(session.state, session.state.account) === 'admin'">
      <catalogs-actions
        v-model:search="search"
        v-model:show-all="showAll"
        v-model:plugins-selected="plugins"
        v-model:owners-selected="owners"
        :admin-mode="session.state.user?.adminMode === 1"
        :facets="catalogsFetch.data.value?.facets || {}"
        :plugins="pluginsList"
      />
    </df-navigation-right>
  </v-container>
</template>

<i18n lang="yaml">
  en:
    catalogs: Catalogs
    catalogDisplayed: No catalogs | {displayed}/{count} catalog displayed | {displayed}/{count} catalogs displayed
    createCatalog: Create a catalog
    noCatalogsCreated: You haven't created any catalogs yet.
    noCatalogsDisplayed: No results match the search criteria.
    retry: Retry
  fr:
    catalogs: Catalogues
    catalogDisplayed: Aucun catalogue | {displayed}/{count} catalogue affiché | {displayed}/{count} catalogues affichés
    createCatalog: Créer un catalogue
    noCatalogsCreated: Vous n'avez pas encore créé de catalogue.
    noCatalogsDisplayed: Aucun résultat ne correspond aux critères de recherche.
    retry: Réessayer

</i18n>

<script setup lang="ts">
import type { CatalogsGetRes } from '#api/doc'
import { getAccountRole } from '@data-fair/lib-vue/session'
import { mdiRefresh, mdiTransitConnection } from '@mdi/js'
import { useAgentState } from '@data-fair/lib-vue-agents'

const session = useSessionAuthenticated()
const showAll = useBooleanSearchParam('showAll')
const search = useStringSearchParam('q')
const plugins = useStringsArraySearchParam('plugin')
const owners = useStringsArraySearchParam('owner')
const { t } = useI18n()

const catalogsParams = computed(() => {
  const params: Record<string, any> = {
    showAll: showAll.value,
    size: 1000
  }
  if (plugins.value.length) params.plugins = plugins.value.join(',')
  if (owners.value.length) params.owners = owners.value.join(',')
  return params
})

const catalogsFetch = useFetch<CatalogsGetRes>(`${$apiPath}/catalogs`, { query: catalogsParams, notifError: false })

/** Subset of a registry artefact document used to label and illustrate catalogs by plugin. */
interface RegistryArtefact {
  _id: string
  name: string
  packageName?: string
  title?: { fr?: string, en?: string }
  thumbnail?: { id: string }
}
// every page, deprecated plugins included: their catalogs still work and must not read as "deleted"
const pluginsFetch = useRegistryPlugins<RegistryArtefact>({ includeDeprecated: true })
const pluginsList = computed(() => (pluginsFetch.data.value?.results ?? []).map(a => ({
  id: a._id,
  title: localizedText(a.title, session.lang.value) || a.packageName || a.name,
  thumbnail: a.thumbnail
})))

const displayCatalogs = computed(() => {
  const catalogs = (catalogsFetch.data.value?.results ?? [])
  if (!search.value) return catalogs
  return catalogs.filter(catalog => catalog.title.toLowerCase().includes(search.value.toLowerCase()))
})

useAgentState('catalogs', () => catalogsFetch.data.value && {
  count: catalogsFetch.data.value.count,
  search: search.value || undefined,
  shown: displayCatalogs.value.slice(0, 30).map(c => `${c.title} (id: ${c._id})`)
})

watch(
  [() => catalogsFetch.data.value?.count, () => displayCatalogs.value.length],
  ([count, displayed]) => {
    setBreadcrumbs([{ text: count === undefined ? t('catalogs') : t('catalogDisplayed', { count, displayed }) }])
  },
  { immediate: true }
)

</script>

<style scoped>
</style>
