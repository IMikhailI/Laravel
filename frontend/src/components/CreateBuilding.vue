<template>
  <div class="flex justify-center">

    <form
      v-if="authStore.token"
      @submit.prevent="submit"
      class="w-full max-w-lg p-6"
    >
      <h2 class="text-2xl mb-4 text-center">
        {{ isEdit ? 'Редактирование корпуса' : 'Добавление корпуса' }}
      </h2>

      <div class="flex flex-col gap-4">

        <InputText
          v-model.trim="name"
          placeholder="Введите название корпуса"
          required
          class="w-full"
        />

        <div>
          <label
            for="building-picture"
            class="block border border-gray-500 rounded-md p-3 cursor-pointer"
          >
            <span class="pi pi-upload mr-3"></span>
            {{ picture ? picture.name : 'Выбрать изображение' }}
          </label>

          <input
            id="building-picture"
            ref="pictureInput"
            type="file"
            accept=".jpg,.jpeg,.png,.webp"
            class="sr-only"
            :required="!isEdit"
            @change="onFileChange"
          />
        </div>

        <Button
          type="submit"
          :label="isEdit ? 'Сохранить' : 'Создать'"
          :loading="sending"
          :disabled="sending"
          class="w-full"
        />

      </div>
    </form>

    <p v-else class="p-6">Войдите в систему, чтобы добавить корпус.</p>

    <Toast position="bottom-right" />
  </div>
</template>


<script>
import { useDataStore } from '@/stores/dataStore'
import { useAuthStore } from '@/stores/authStore'
import { useToast } from 'primevue/usetoast'

import InputText from 'primevue/inputtext'
import Button from 'primevue/button'
import Toast from 'primevue/toast'

export default {
  components: {
    InputText,
    Button,
    Toast,
  },

  setup() {
    const toast = useToast()
    return { toast }
  },

  data() {
    return {
      dataStore: useDataStore(),
      authStore: useAuthStore(),
      name: '',
      picture: null,
      sending: false,
    }
  },

  computed: {
    buildingId() {
      return this.$route.params.id
    },

    isEdit() {
      return Boolean(this.buildingId)
    },
  },

  watch: {
    buildingId: {
      immediate: true,

      async handler(id) {
        if (!id) {
          this.name = ''
          this.picture = null
          return
        }

        const building = await this.dataStore.getBuilding(id)

        if (building) {
          this.name = building.name
        }
      },
    },
  },

  methods: {
    onFileChange(event) {
      this.picture = event.target.files[0] || null
    },

    async submit() {
      if (!this.name || (!this.isEdit && !this.picture)) return

      this.sending = true

      try {
        const success = this.isEdit
          ? await this.dataStore.updateBuilding(
              this.buildingId,
              this.name,
              this.picture
            )
          : await this.dataStore.createBuilding(
              this.name,
              this.picture
            )

        if (success) {
          this.toast.add({
            severity: 'success',
            summary: 'Успешно',
            detail: this.isEdit ? 'Корпус обновлён' : 'Корпус создан',
            life: 3000,
          })

          if (!this.isEdit) {
            this.name = ''
            this.picture = null
            this.$refs.pictureInput.value = ''
          }
        } else {
          this.toast.add({
            severity: 'error',
            summary: `Ошибка ${this.dataStore.errorCode || ''}`,
            detail: this.dataStore.errorMessage,
            life: 4000,
          })
        }
      } finally {
        this.sending = false
      }
    },
  },
}
</script>
