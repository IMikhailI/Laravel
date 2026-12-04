import { defineStore } from 'pinia'
import axios from 'axios'

const backendUrl = import.meta.env.VITE_BACKEND_URL

function getHeaders() {
  const token = localStorage.getItem('token')

  const headers = {
    Accept: 'application/json',
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  return headers
}

export const useDataStore = defineStore('data', {
  state: () => ({
    buildings: [],
    buildingsTotal: 0,

    rooms: [],
    roomsTotal: 0,

    guests: [],
    guestsTotal: 0,

    loading: false,
    errorMessage: '',
    errorCode: null,
  }),

  actions: {
    async getBuildings(page = 0, perpage = 5, search = '') {
      this.loading = true
      this.errorMessage = ''

      try {
        const response = await axios.get(`${backendUrl}/buildings`, {
          params: { page, perpage, search },
          headers: getHeaders(),
        })

        this.buildings = response.data
      } catch (error) {
        this.buildings = []
        this.errorMessage = error.response?.data?.message || error.message
      } finally {
        this.loading = false
      }
    },

    async getBuildingsTotal(search = '') {
      try {
        const response = await axios.get(`${backendUrl}/buildings/total`, {
          params: { search },
          headers: getHeaders(),
        })

        this.buildingsTotal = response.data
      } catch (error) {
        this.buildingsTotal = 0
        this.errorMessage = error.response?.data?.message || error.message
      }
    },

    async getRooms(page = 0, perpage = 5) {
      this.loading = true
      this.errorMessage = ''

      try {
        const response = await axios.get(`${backendUrl}/rooms`, {params: { page, perpage }, headers: getHeaders()})

        this.rooms = response.data
      } catch (error) {
        this.rooms = []
        this.errorMessage = error.response?.data?.message || error.message
      } finally {
        this.loading = false
      }
    },

    async getRoomsTotal() {
      try {
        const response = await axios.get(`${backendUrl}/rooms/total`, {headers: getHeaders()})

        this.roomsTotal = response.data
      } catch (error) {
        this.roomsTotal = 0
        this.errorMessage = error.response?.data?.message || error.message
      }
    },

    async getGuests(page = 0, perpage = 5) {
      this.loading = true
      this.errorMessage = ''

      try {
        const response = await axios.get(`${backendUrl}/guests`, {params: { page, perpage }, headers: getHeaders()})

        this.guests = response.data
      } catch (error) {
        this.guests = []
        this.errorMessage = error.response?.data?.message || error.message
      } finally {
        this.loading = false
      }
    },

    async getGuestsTotal() {
      try {
        const response = await axios.get(`${backendUrl}/guests/total`, {headers: getHeaders()})

        this.guestsTotal = response.data
      } catch (error) {
        this.guestsTotal = 0
        this.errorMessage = error.response?.data?.message || error.message
      }
    },

    async createBuilding(name, picture) {
      this.errorMessage = ''
      this.errorCode = null
      const formData = new FormData()
      formData.append('name', name)
      formData.append('picture', picture)

      try {
        const response = await axios.post(`${backendUrl}/buildings`, formData, {headers: getHeaders()})
        this.errorCode = response.status
        return true
      } catch (error) {
        this.errorCode = error.response?.status ?? 0
        this.errorMessage = error.response?.data?.message || error.message
        return false
      }
    },

    async deleteBuilding(id) {
      this.errorMessage = ''
      this.errorCode = null

      try {
        const response = await axios.delete(`${backendUrl}/buildings/${id}`, {headers: getHeaders()})

        this.errorCode = response.status
        return true
      } catch (error) {
        this.errorCode = error.response?.status ?? 0
        this.errorMessage = error.response?.data?.message || error.message
        return false
      }
    },

    async getBuilding(id) {
      this.errorMessage = ''
      this.errorCode = null

      try {
        const response = await axios.get(`${backendUrl}/buildings/${id}`, {headers: getHeaders()})

        return response.data
      } catch (error) {
        this.errorCode = error.response?.status ?? 0
        this.errorMessage = error.response?.data?.message || error.message
        return null
      }
    },

    async updateBuilding(id, name, picture) {
      this.errorMessage = ''
      this.errorCode = null

      const formData = new FormData()
      formData.append('name', name)

      if (picture) {
        formData.append('picture', picture)
      }

      try {
        const response = await axios.post(`${backendUrl}/buildings/${id}`, formData, {headers: getHeaders()})

        this.errorCode = response.status
        return true
      } catch (error) {
        this.errorCode = error.response?.status ?? 0
        this.errorMessage = error.response?.data?.message || error.message
        return false
      }
    },
  },
})
