import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useReviewsStore = defineStore('reviews', () => {
  const moderation = ref({}) // listing id -> 'pending' | 'approved' | 'rejected'
  const ratings = ref([]) // { id, listingId, stars, comment }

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

  function trustFor(listing) {
    const list = ratingsFor(listing.id)
    if (list.length === 0) return Number(listing.trustScore) || 0
    const avg = list.reduce((sum, r) => sum + r.stars, 0) / list.length
    return Math.round(avg * 20)
  }

  return { moderation, ratings, statusOf, setStatus, addRating, ratingsFor, trustFor }
})