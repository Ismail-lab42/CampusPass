import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useHandoversStore = defineStore('handovers', () => {
  const items = ref([
    {
      id: 1,
      owner: 'Aiman',
      room: 'Single room near UTM Gate 1',
      moveOut: '2027-01-15',
      rent: 450,
      belongings: ['Study desk', 'Ceiling fan', 'Mini fridge'],
      note: 'Quiet housemates. The landlord is friendly and fixes things quickly.',
      status: 'open',
      requests: [],
    },
    {
      id: 2,
      owner: 'Sarah',
      room: 'Shared room, furnished',
      moveOut: '2027-02-01',
      rent: 300,
      belongings: ['Wardrobe', 'Bookshelf'],
      note: 'Utilities are split four ways, about RM40 each.',
      status: 'open',
      requests: [],
    },
  ])

  function post({ owner, room, moveOut, rent, belongings, note }) {
    items.value.unshift({
      id: Date.now(),
      owner,
      room,
      moveOut,
      rent: Number(rent),
      belongings,
      note,
      status: 'open',
      requests: [],
    })
  }

  function requestTakeover(id, junior, message) {
    const h = items.value.find((x) => x.id === id)
    if (!h || h.status !== 'open') return
    if (h.requests.some((r) => r.junior === junior)) return
    h.requests.push({ id: Date.now(), junior, message, status: 'pending' })
  }

  function respond(id, requestId, decision) {
    const h = items.value.find((x) => x.id === id)
    if (!h) return

    const req = h.requests.find((r) => r.id === requestId)
    if (!req || req.status !== 'pending') return

    if (decision === 'accepted') {
      req.status = 'accepted'
      h.status = 'handed over'
      h.requests.forEach((r) => {
        if (r !== req && r.status === 'pending') r.status = 'declined'
      })
    } else {
      req.status = 'declined'
    }
  }

  function withdraw(id) {
    const h = items.value.find((x) => x.id === id)
    if (h && h.status === 'open') h.status = 'withdrawn'
  }

  return { items, post, requestTakeover, respond, withdraw }
})