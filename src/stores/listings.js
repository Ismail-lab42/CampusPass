import { defineStore } from 'pinia'
import { ref } from 'vue'
import { listings as seed } from '../data/listings'

export const useListingsStore = defineStore('listings', () => {
  const items = ref([...seed])

  function addListing({ title, area, rent, roomType, availableFrom, landlord }) {
    items.value.unshift({
      id: Date.now(),
      title,
      area,
      rent: Number(rent),
      roomType,
      availableFrom,
      landlord,
      trustScore: 50,
      photos: [],
    })
  }

  return { items, addListing }
})