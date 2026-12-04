<template>
  <div class="p-4">
    <ConfirmPopup />
    <Toast />
    <h1 class="text-2xl mb-4">Корпуса</h1>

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
      <template #header>
        <div class="flex gap-2">
          <InputText
            v-model="search"
            placeholder="Поиск корпуса"
          />
          <Button
            label="Поиск"
            @click="onPushSearchButton"
          />
        </div>
      </template>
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
      <Column header="Действия">
        <template #body="{ data }">
          <Button
            v-if="authStore.token"
            icon="pi pi-pencil"
            severity="secondary"
            class="mr-2"
            @click="$router.push(`/buildings/create/${data.id}`)"
          />
          <Button
            v-if="authStore.token"
            icon="pi pi-trash"
            severity="danger"
            @click="confirmDelete($event, data.id)"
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
import InputText from 'primevue/inputtext'
import ConfirmPopup from 'primevue/confirmpopup'
import Toast from 'primevue/toast'
import { useConfirm } from 'primevue/useconfirm'
import { useToast } from 'primevue/usetoast'

export default {
  components: {
    DataTable,
    Column,
    Button,
    InputText,
    ConfirmPopup,
    Toast,
  },

  setup() {
    const confirm = useConfirm()
    const toast = useToast()

    return { confirm, toast }
  },

  data() {
    return {
      authStore: useAuthStore(),
      dataStore: useDataStore(),
      first: 0,
      rows: 5,
      search: '',
    }
  },

  methods: {
    async loadData() {
      await this.dataStore.getBuildingsTotal(this.search)
      await this.dataStore.getBuildings(0, this.rows, this.search)
    },

    onPage(event) {
      this.first = event.first
      this.rows = event.rows
      this.dataStore.getBuildings(event.page, event.rows, this.search)
    },

    async onPushSearchButton() {
      this.first = 0
      await this.dataStore.getBuildingsTotal(this.search)
      await this.dataStore.getBuildings(0, this.rows, this.search)
    },

    confirmDelete(event, id) {
      this.confirm.require({
        target: event.currentTarget,
        message: 'Вы действительно хотите удалить корпус?',
        icon: 'pi pi-exclamation-triangle',
        acceptLabel: 'Да',
        rejectLabel: 'Нет',
        accept: () => this.onDeleteBuilding(id),
      })
    },

    async onDeleteBuilding(id) {
      const success = await this.dataStore.deleteBuilding(id)

      if (success) {
        this.toast.add({
          severity: 'success',
          summary: 'Успешно',
          detail: 'Корпус удалён',
          life: 3000,
        })

        this.first = 0
        await this.loadData()
      } else {
        this.toast.add({
          severity: 'error',
          summary: `Ошибка ${this.dataStore.errorCode}`,
          detail: this.dataStore.errorMessage,
          life: 4000,
        })
      }
    },
  },

  mounted() {this.loadData()},
}
</script>
