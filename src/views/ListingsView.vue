<script setup>
import { ref, computed } from 'vue'
import { useListingsStore } from '../stores/listings'
import { useReviewsStore } from '../stores/reviews'
import ListingCard from '../components/ListingCard.vue'

const listingsStore = useListingsStore()
const reviews = useReviewsStore()

const search = ref('')
const maxRent = ref('')
const roomType = ref('')
const moveInDate = ref('')

const filtered = computed(() =>
  listingsStore.items.filter((l) => {
    if (reviews.statusOf(l.id) === 'rejected') return false
    const matchesText = (l.title + ' ' + l.area).toLowerCase().includes(search.value.toLowerCase())
    const matchesRent = !maxRent.value || l.rent <= Number(maxRent.value)
    const matchesType = !roomType.value || l.roomType === roomType.value
    const matchesDate = !moveInDate.value || !l.availableFrom || l.availableFrom <= moveInDate.value
    return matchesText && matchesRent && matchesType && matchesDate
  })
)

function clearFilters() {
  search.value = ''
  maxRent.value = ''
  roomType.value = ''
  moveInDate.value = ''
}
</script>

<template>
  <div style="padding: 1rem">
    <h1>Find a Room</h1>

    <div class="filters">
      <input v-model="search" placeholder="Search keyword or area" />
      <input v-model="maxRent" type="number" placeholder="Max rent (RM)" />
      <select v-model="roomType">
        <option value="">All types</option>
        <option value="single">Single</option>
        <option value="shared">Shared</option>
        <option value="master">Master</option>
      </select>
      <label>
        Move-in by
        <input v-model="moveInDate" type="date" />
      </label>
      <button @click="clearFilters">Clear</button>
    </div>

    <p v-if="filtered.length === 0">No rooms match your search</p>
    <ListingCard v-for="item in filtered" :key="item.id" :listing="item" />
  </div>
</template>

<style scoped>
.filters { display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 1rem; align-items: center; }
input, select, button { padding: 0.5rem; }
</style>