<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { listings } from '../data/listings'

const route = useRoute()

const listing = computed(
  () => listings.find((l) => String(l.id) === String(route?.params?.id)) ?? listings[0]
)

const photos = computed(() => listing.value.photos ?? [])
const activePhoto = ref(0)
const viewingRequested = ref(false)

const passport = computed(() => [
  { label: 'Room type', value: listing.value.roomType ?? 'N/A' },
  { label: 'Area', value: listing.value.area },
  { label: 'Monthly rent', value: 'RM' + listing.value.rent },
  { label: 'Available from', value: listing.value.availableFrom ?? 'Ask landlord' },
  { label: 'Trust score', value: listing.value.trustScore },
])
</script>

<template>
  <div style="padding: 1rem">
    <h1>{{ listing.title }}</h1>
    <p>{{ listing.area }} · RM{{ listing.rent }} / month</p>

    <section v-if="photos.length" class="gallery">
      <img :src="photos[activePhoto]" alt="Room photo" class="main" />
      <div class="thumbs">
        <img
          v-for="(p, i) in photos"
          :key="i"
          :src="p"
          :class="{ active: i === activePhoto }"
          @click="activePhoto = i"
        />
      </div>
    </section>
    <p v-else class="muted">No photos yet</p>

    <section class="passport">
      <h2>Room passport</h2>
      <div v-for="item in passport" :key="item.label" class="row">
        <span>{{ item.label }}</span>
        <strong>{{ item.value }}</strong>
      </div>
    </section>

    <button :disabled="viewingRequested" @click="viewingRequested = true">
      {{ viewingRequested ? 'Viewing requested' : 'Book Viewing' }}
    </button>
  </div>
</template>

<style scoped>
.gallery .main { width: 100%; max-width: 480px; border-radius: 8px; }
.thumbs { display: flex; gap: 0.5rem; margin-top: 0.5rem; }
.thumbs img { width: 70px; height: 50px; object-fit: cover; border-radius: 4px; cursor: pointer; opacity: 0.6; }
.thumbs img.active { opacity: 1; outline: 2px solid #1a56db; }
.passport { max-width: 360px; margin: 1.5rem 0; }
.row { display: flex; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid #eee; }
.muted { color: #888; }
button { padding: 0.65rem 1.2rem; font-size: 1rem; }
</style>