<template>
  <template v-if="catalog">
    <v-list-item
      v-if="catalog.capabilities.includes('import')"
      :to="`/catalogs/${catalog._id}/imports/new`"
    >
      <template #prepend>
        <v-icon
          :icon="mdiPlusCircle"
          color="primary"
        />
      </template>
      {{ t('createNewImport') }}
    </v-list-item>

    <v-list-item
      v-if="supportPublication"
      :to="`/catalogs/${catalog._id}/publications/new`"
    >
      <template #prepend>
        <v-icon
          :icon="mdiPlusCircle"
          color="primary"
        />
      </template>
      {{ t('createNewPublication') }}
    </v-list-item>

    <v-menu
      v-model="showDuplicateMenu"
      :close-on-content-click="false"
      max-width="500"
    >
      <template #activator="{ props }">
        <v-list-item v-bind="props">
          <template #prepend>
            <v-icon
              :icon="mdiContentDuplicate"
              color="primary"
            />
          </template>
          {{ t('duplicate') }}
        </v-list-item>
      </template>
      <v-card
        :title="t('duplicateCatalog')"
        :loading="duplicateCatalog.loading.value ? 'warning' : undefined"
      >
        <v-card-text class="pb-0">
          {{ t('descriptionDuplicateCatalog', { title: catalog.title }) }}
          <v-text-field
            v-model="duplicateTitle"
            :label="t('newCatalogTitle')"
            :placeholder="catalog.title + t('copy')"
            class="mt-2"
            hide-details="auto"
            clearable
          />
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn
            :disabled="duplicateCatalog.loading.value"
            @click="showDuplicateMenu = false"
          >
            {{ t('cancel') }}
          </v-btn>
          <v-btn
            :loading="duplicateCatalog.loading.value"
            color="primary"
            variant="flat"
            @click="duplicateCatalog.execute()"
          >
            {{ t('duplicate') }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-menu>

    <v-menu
      v-model="showDeleteMenu"
      :close-on-content-click="false"
      max-width="500"
    >
      <template #activator="{ props }">
        <v-list-item v-bind="props">
          <template #prepend>
            <v-icon
              :icon="mdiDelete"
              color="warning"
            />
          </template>
          {{ t('delete') }}
        </v-list-item>
      </template>
      <v-card
        :title="t('deleteCatalog')"
        :loading="deleteCatalog.loading.value ? 'warning' : undefined"
      >
        <v-card-text class="pb-0">
          {{ t('confirmDeleteCatalog', { title: catalog?.title }) }}
          <v-checkbox
            v-if="supportPublication"
            v-model="deletePublication"
            :label="t('deletePublication')"
            base-color="warning"
            color="warning"
            hide-details
          />
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn
            :disabled="deleteCatalog.loading.value"
            @click="showDeleteMenu = false; deletePublication = false"
          >
            {{ t('no') }}
          </v-btn>
          <v-btn
            :loading="deleteCatalog.loading.value"
            color="warning"
            variant="flat"
            @click="deleteCatalog.execute()"
          >
            {{ t('yes') }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-menu>

    <v-menu
      v-model="showChangeOwnerMenu"
      :close-on-content-click="false"
      max-width="500"
    >
      <template #activator="{ props }">
        <v-list-item v-bind="props">
          <template #prepend>
            <v-icon
              :icon="mdiAccount"
              color="warning"
            />
          </template>
          {{ t('changeOwner') }}
        </v-list-item>
      </template>
      <v-card>
        <v-card-title primary-title>
          {{ t('changeOwner') }}
        </v-card-title>
        <v-progress-linear
          v-if="changeOwner.loading.value"
          color="warning"
          indeterminate
        />
        <v-card-text>
          <owner-pick
            v-model="newOwner"
            v-model:ready="ownersReady"
            message=" "
            other-accounts
          />
          <v-alert
            :title="t('sensitiveOperation')"
            :text="t('changeOwnerWarning')"
            type="warning"
            variant="outlined"
          />
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn
            :disabled="changeOwner.loading.value"
            @click="showChangeOwnerMenu = false"
          >
            {{ t('cancel') }}
          </v-btn>
          <v-btn
            :disabled="!ownersReady"
            :loading="changeOwner.loading.value"
            color="warning"
            variant="flat"
            @click="changeOwner.execute()"
          >
            {{ t('confirm') }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-menu>
  </template>
</template>

<i18n lang="yaml">
  en:
    cancel: Cancel
    catalogDeleted: Catalog deleted!
    catalogDuplicated: Catalog duplicated!
    changeOwner: Change owner
    changeOwnerWarning: Changing the owner of a catalog may have consequences on the execution of the catalog.
    confirm: Confirm
    confirmDeleteCatalog: Do you really want to delete the catalog "{title}"? Deletion is permanent and data cannot be recovered.
    copy: " (copy)"
    createNewImport: Create new import
    createNewPublication: Create new publication
    delete: Delete catalog
    deleteCatalog: Delete catalog
    deletePublication: Delete also all publications of this catalog
    descriptionDuplicateCatalog: You are about to create a copy of the catalog "{title}".
    duplicate: Duplicate catalog
    duplicateCatalog: Duplicate catalog
    errorChangingOwner: Error while changing the owner
    errorDeletingCatalog: Error while deleting the catalog
    errorDuplicatingCatalog: Error while duplicating the catalog
    newCatalogTitle: New catalog title
    no: No
    ownerChanged: Owner changed!
    sensitiveOperation: Sensitive operation
    yes: Yes

  fr:
    cancel: Annuler
    catalogDeleted: Catalogue supprimé !
    catalogDuplicated: Catalogue dupliqué !
    changeOwner: Changer le propriétaire
    changeOwnerWarning: Changer le propriétaire d'un catalogue peut avoir des conséquences sur l'execution du catalogue.
    confirm: Confirmer
    confirmDeleteCatalog: Voulez-vous vraiment supprimer le catalogue "{title}" ? La suppression est définitive et les données ne pourront pas être récupérées.
    copy: " (copie)"
    createNewImport: Créer un nouvel import
    createNewPublication: Créer une nouvelle publication
    delete: Supprimer le catalogue
    deleteCatalog: Suppression du catalogue
    deletePublication: Supprimer également toutes les publications de ce catalogue
    descriptionDuplicateCatalog: Vous êtes sur le point de créer une copie du catalogue "{title}".
    duplicate: Dupliquer le catalogue
    duplicateCatalog: Duplication du catalogue
    errorChangingOwner: Erreur lors de le changement de propriétaire
    errorDeletingCatalog: Erreur lors de la suppression du catalogue
    errorDuplicatingCatalog: Erreur lors de la duplication du catalogue
    newCatalogTitle: Titre du nouveau catalogue
    no: Non
    ownerChanged: Propriétaire changé !
    sensitiveOperation: Opération sensible
    yes: Oui

</i18n>

<script setup lang="ts">
import ownerPick from '@data-fair/lib-vuetify/owner-pick.vue'

const { t } = useI18n()
const { catalog, supportPublication } = useCatalogStore()
const showDuplicateMenu = ref(false)
const showDeleteMenu = ref(false)
const showChangeOwnerMenu = ref(false)
const deletePublication = ref(false)
const ownersReady = ref(false)
const newOwner = ref<Record<string, string> | null>(null)
const duplicateTitle = ref(catalog.value?.title + t('copy'))

const router = useRouter()

const changeOwner = useAsyncAction(
  async () => {
    await $fetch(`/catalogs/${catalog.value?._id}`, {
      method: 'PATCH',
      body: JSON.stringify({ owner: newOwner.value })
    })
    showChangeOwnerMenu.value = false
  },
  {
    success: t('ownerChanged'),
    error: t('errorChangingOwner'),
  }
)

const deleteCatalog = useAsyncAction(
  async () => {
    const url = deletePublication.value
      ? `/catalogs/${catalog.value?._id}?deletePublications=true`
      : `/catalogs/${catalog.value?._id}`

    await $fetch(url, { method: 'DELETE' })
    await router.replace('/catalogs')
    showDeleteMenu.value = false
    deletePublication.value = false
  },
  {
    success: t('catalogDeleted'),
    error: t('errorDeletingCatalog'),
  }
)

const duplicateCatalog = useAsyncAction(
  async () => {
    const newCatalog = await $fetch('/catalogs', {
      method: 'POST',
      body: JSON.stringify({
        title: duplicateTitle.value || catalog.value?.title + t('copy'),
        description: catalog.value?.description,
        plugin: catalog.value?.plugin,
        owner: catalog.value?.owner,
        config: catalog.value?.config,
      })
    })
    await router.push(`/catalogs/${newCatalog._id}`)
    router.go(0) // Refresh the page to get the new catalog
    showDuplicateMenu.value = false
  },
  {
    success: t('catalogDuplicated'),
    error: t('errorDuplicatingCatalog'),
  }
)
</script>

<style scoped>
</style>
