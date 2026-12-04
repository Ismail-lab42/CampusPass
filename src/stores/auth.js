import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
  }),
  actions: {
    login(email, role) {
      this.user = { name: email.split('@')[0], email, role }
    },
    logout() {
      this.user = null
    },
  },
})

