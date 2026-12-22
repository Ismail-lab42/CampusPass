import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useViewingsStore = defineStore('viewings', () => {
  const slots = ref([
    { id: 1, room: 'Single room near UTM Gate 1', date: '2026-12-26', time: '10:00', bookedBy: null },
    { id: 2, room: 'Single room near UTM Gate 1', date: '2026-12-26', time: '14:00', bookedBy: 'Another student' },
    { id: 3, room: 'Shared room, furnished', date: '2026-12-27', time: '11:00', bookedBy: null },
    { id: 4, room: 'Master room with aircond', date: '2026-12-27', time: '16:00', bookedBy: null },
  ])

  const sorted = computed(() =>
    [...slots.value].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
  )

  function book(id, who) {
    const s = slots.value.find((x) => x.id === id)
    if (!s || s.bookedBy) return false
    s.bookedBy = who
    return true
  }

  function cancel(id, who) {
    const s = slots.value.find((x) => x.id === id)
    if (s && s.bookedBy === who) s.bookedBy = null
  }

  function addSlot({ room, date, time }) {
    const clash = slots.value.some((s) => s.room === room && s.date === date && s.time === time)
    if (clash) return false
    slots.value.push({ id: Date.now(), room, date, time, bookedBy: null })
    return true
  }

  function removeSlot(id) {
    const s = slots.value.find((x) => x.id === id)
    if (s && !s.bookedBy) slots.value = slots.value.filter((x) => x.id !== id)
  }

  return { slots, sorted, book, cancel, addSlot, removeSlot }
})
