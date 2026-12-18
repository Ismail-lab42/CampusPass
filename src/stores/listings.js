import { defineStore } from 'pinia'
import { ref } from 'vue'
import { listings as seed } from '../data/listings'

export const useListingsStore = defineStore('listings', () => {
  const items = ref([...seed])

  function addListing({ title, area, rent, roomType, availableFrom }) {
    items.value.unshift({
      id: Date.now(),
      title,
      area,
      rent: Number(rent),
      roomType,
      availableFrom,
      trustScore: 50,
      photos: [],
    })
  }

  return { items, addListing }
})
