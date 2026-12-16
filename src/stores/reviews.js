import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useReviewsStore = defineStore('reviews', () => {
  const moderation = ref({}) // listing id -> 'pending' | 'approved' | 'rejected'
  const ratings = ref([]) // { listingId, stars, comment }

  function statusOf(id) {
    return moderation.value[id] ?? 'pending'
  }

  function setStatus(id, status) {
    moderation.value[id] = status
  }

  function addRating(listingId, stars, comment) {
    ratings.value.unshift({ id: Date.now(), listingId, stars: Number(stars), comment })
  }

  function ratingsFor(listingId) {
    return ratings.value.filter((r) => String(r.listingId) === String(listingId))
  }

  return { moderation, ratings, statusOf, setStatus, addRating, ratingsFor }
})