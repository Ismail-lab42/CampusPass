import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useVerificationStore = defineStore('verification', () => {
  const requests = ref([
    { id: 1, landlord: 'Mr Tan', document: 'Title deed', status: 'pending' },
  ])

  function submit(landlord, document) {
    requests.value.unshift({ id: Date.now(), landlord, document, status: 'pending' })
  }

  function setStatus(id, status) {
    const r = requests.value.find((x) => x.id === id)
    if (r) r.status = status
  }

  return { requests, submit, setStatus }
})
