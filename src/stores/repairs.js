import { defineStore } from 'pinia'
import { ref } from 'vue'

export const STEPS = ['Reported', 'Acknowledged', 'In Progress', 'Resolved', 'Closed']

export const useRepairsStore = defineStore('repairs', () => {
  const tickets = ref([
    {
      id: 1,
      title: 'Ceiling fan not working',
      room: 'Room A',
      urgency: 'high',
      status: 'Resolved',
      history: [
        { status: 'Reported', time: '2026-12-05 09:10' },
        { status: 'Acknowledged', time: '2026-12-05 11:30' },
        { status: 'In Progress', time: '2026-12-06 10:00' },
        { status: 'Resolved', time: '2026-12-06 16:45' },
      ],
    },
    {
      id: 2,
      title: 'Leaking tap',
      room: 'Room B',
      urgency: 'medium',
      status: 'In Progress',
      history: [
        { status: 'Reported', time: '2026-12-06 08:20' },
        { status: 'Acknowledged', time: '2026-12-06 09:00' },
        { status: 'In Progress', time: '2026-12-07 10:15' },
      ],
    },
  ])

  function setStatus(id, status) {
    const t = tickets.value.find((x) => x.id === id)
    if (!t || t.status === status) return
    t.status = status
    t.history.push({ status, time: new Date().toLocaleString() })
  }

  function addTicket({ title, room, urgency, reportedBy }) {
    const id = Date.now()
    tickets.value.unshift({
      id,
      title,
      room,
      urgency,
      reportedBy,
      status: 'Reported',
      history: [{ status: 'Reported', time: new Date().toLocaleString() }],
    })
    return id
  }

  return { tickets, setStatus, addTicket }
})