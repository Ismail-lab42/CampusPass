<script setup>
import { ref, computed } from 'vue'
import { useListingsStore } from '../stores/listings'
import { useReviewsStore } from '../stores/reviews'
import ListingCard from '../components/ListingCard.vue'

const listingsStore = useListingsStore()
const reviews = useReviewsStore()

const search = ref('')
const area = ref('')
const maxRent = ref('')
const roomType = ref('')
const moveInDate = ref('')
const sortBy = ref('newest')

const areas = computed(() =>
  [...new Set(listingsStore.items.map((l) => l.area).filter(Boolean))].sort()
)

const activeFilters = computed(
  () =>
    [
      search.value,
      area.value,
      maxRent.value,
      roomType.value,
      moveInDate.value
    ].filter(Boolean).length
)

const filtered = computed(() => {
  const list = listingsStore.items.filter((l) => {
    if (reviews.statusOf(l.id) === 'rejected') return false

    const text = (l.title + ' ' + l.area).toLowerCase()
    const matchesText = text.includes(search.value.toLowerCase())
    const matchesArea = !area.value || l.area === area.value
    const matchesRent = !maxRent.value || l.rent <= Number(maxRent.value)
    const matchesType = !roomType.value || l.roomType === roomType.value
    const matchesDate =
      !moveInDate.value ||
      !l.availableFrom ||
      l.availableFrom <= moveInDate.value

    return matchesText && matchesArea && matchesRent && matchesType && matchesDate
  })

  if (sortBy.value === 'rent-low') list.sort((a, b) => a.rent - b.rent)
  if (sortBy.value === 'rent-high') list.sort((a, b) => b.rent - a.rent)
  if (sortBy.value === 'trust') {
    list.sort((a, b) => reviews.trustFor(b) - reviews.trustFor(a))
  }

  return list
})

function clearFilters() {
  search.value = ''
  area.value = ''
  maxRent.value = ''
  roomType.value = ''
  moveInDate.value = ''
}
</script>

<template>
  <div class="page">
    <h1>Find a Room</h1>
    <p class="page-sub">Search rooms near campus and narrow them down.</p>

    <div class="card">
      <div class="toolbar">
        <input
          v-model="search"
          class="grow"
          placeholder="Search keyword or area"
        />

        <select v-model="area">
          <option value="">All areas</option>
          <option v-for="a in areas" :key="a" :value="a">{{ a }}</option>
        </select>

        <select v-model="roomType">
          <option value="">All types</option>
          <option value="single">Single</option>
          <option value="shared">Shared</option>
          <option value="master">Master</option>
        </select>

        <input
          v-model="maxRent"
          type="number"
          min="0"
          placeholder="Max rent (RM)"
        />
      </div>

      <div class="toolbar tight">
        <label class="muted">
          Move-in by
          <input v-model="moveInDate" type="date" />
        </label>

        <label class="muted">
          Sort by
          <select v-model="sortBy">
            <option value="newest">Newest</option>
            <option value="rent-low">Rent: low to high</option>
            <option value="rent-high">Rent: high to low</option>
            <option value="trust">Highest trust</option>
          </select>
        </label>

        <button
          class="btn btn-sm"
          :disabled="activeFilters === 0"
          @click="clearFilters"
        >
          Clear filters{{ activeFilters ? ' (' + activeFilters + ')' : '' }}
        </button>
      </div>
    </div>

    <p class="muted">
      {{ filtered.length }} room{{ filtered.length === 1 ? '' : 's' }} found
    </p>

    <div v-if="filtered.length === 0" class="empty">
      No rooms match your search
    </div>

    <ListingCard
      v-for="item in filtered"
      :key="item.id"
      :listing="item"
    />
  </div>
</template>

<style scoped>
.grow {
  flex: 1;
  min-width: 180px;
}

.tight {
  margin-bottom: 0;
}

label {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.9rem;
}
</style>