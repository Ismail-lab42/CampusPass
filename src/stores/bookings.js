import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useBookingsStore = defineStore('bookings', () => {
  const bookings = ref([
    { id: 1, room: 'Single room near UTM Gate 1', date: '2026-12-20', status: 'pending' },
    { id: 2, room: 'Shared room, furnished', date: '2026-12-22', status: 'accepted' },
    { id: 3, room: 'Master room with aircond', date: '2027-01-05', status: 'declined' },
  ])

  const pendingCount = computed(() => bookings.value.filter((b) => b.status === 'pending').length)

  function addBooking({ room, date, months, message }) {
    bookings.value.unshift({ id: Date.now(), room, date, months, message, status: 'pending' })
  }

  function cancelBooking(id) {
    const b = bookings.value.find((x) => x.id === id)
    if (b && b.status === 'pending') b.status = 'cancelled'
  }

  function setStatus(id, status) {
    const b = bookings.value.find((x) => x.id === id)
    if (b && b.status === 'pending' && (status === 'accepted' || status === 'declined')) {
      b.status = status
    }
  }

  return { bookings, pendingCount, addBooking, cancelBooking, setStatus }
})
