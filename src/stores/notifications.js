import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useNotificationsStore = defineStore('notifications', () => {
  const items = ref([
    { id: 1, message: 'Your viewing request was accepted', read: false },
    { id: 2, message: 'Repair ticket #2 is now In Progress', read: false },
  ])

  const unread = computed(() => items.value.filter((n) => !n.read).length)

  function add(message) {
    items.value.unshift({ id: Date.now(), message, read: false })
  }

  function markAllRead() {
    items.value.forEach((n) => (n.read = true))
  }

  return { items, unread, add, markAllRead }
})