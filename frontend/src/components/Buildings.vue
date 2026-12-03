<template>
  <div class="p-4">
    <h1 class="text-2xl mb-4">Корпуса</h1>

    <p v-if="dataStore.errorMessage" class="text-red-500 mb-3">
      {{ dataStore.errorMessage }}
    </p>

    <DataTable
      :value="dataStore.buildings"
      dataKey="id"
      paginator
      lazy
      :rows="rows"
      :first="first"
      :totalRecords="dataStore.buildingsTotal"
      :loading="dataStore.loading"
      showGridlines
      stripedRows
      :rowsPerPageOptions="[2, 5, 10]"
      @page="onPage"
    >
      <Column field="id" header="ID" />
      <Column field="name" header="Название корпуса" />
      <Column header="Фотография">
        <template #body="{ data }">
          <img
            v-if="data.picture_link"
            :src="data.picture_link"
            :alt="data.name"
            class="w-24 h-16 object-cover"
          />
        </template>
      </Column>

      <template #footer>
        <div v-if="authStore.token" class="flex justify-end">
          <Button
            label="Добавить корпус"
            icon="pi pi-plus"
            @click="$router.push('/buildings/create')"
          />
        </div>
      </template>
      <template #empty>
        Корпуса не найдены.
      </template>
    </DataTable>
  </div>
</template>

<script>
import { useDataStore } from '@/stores/dataStore'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Button from 'primevue/button'
import { useAuthStore } from '@/stores/authStore'

export default {
  components: {
    DataTable,
    Column,
    Button,
  },

  data() {
    return {
      authStore: useAuthStore(),
      dataStore: useDataStore(),
      first: 0,
      rows: 5,
    }
  },

  methods: {
    async loadData() {
      await this.dataStore.getBuildingsTotal()
      await this.dataStore.getBuildings(0, this.rows)
    },
    onPage(event) {
      this.first = event.first
      this.rows = event.rows
      this.dataStore.getBuildings(event.page, event.rows)
    },
  },

  mounted() {this.loadData()},
}
</script>
