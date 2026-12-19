<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useListingsStore } from '../stores/listings'
import { useReviewsStore } from '../stores/reviews'
import { useVerificationStore } from '../stores/verification'
import TrustBadge from '../components/TrustBadge.vue'

const route = useRoute()
const router = useRouter()
const listingsStore = useListingsStore()
const reviews = useReviewsStore()
const verification = useVerificationStore()

const listing = computed(
  () => listingsStore.items.find((l) => String(l.id) === String(route?.params?.id)) ?? listingsStore.items[0]
)

const verified = computed(
  () =>
    !!listing.value.landlord &&
    verification.requests.some((r) => r.landlord === listing.value.landlord && r.status === 'verified')
)

const photos = computed(() => listing.value.photos ?? [])
const activePhoto = ref(0)

const passport = computed(() => [
  { label: 'Room type', value: listing.value.roomType ?? 'N/A' },
  { label: 'Area', value: listing.value.area },
  { label: 'Monthly rent', value: 'RM' + listing.value.rent },
  { label: 'Available from', value: listing.value.availableFrom || 'Ask landlord' },
])

const stars = ref(5)
const comment = ref('')
const listingReviews = computed(() => reviews.ratingsFor(listing.value.id))

function submitReview() {
  if (!comment.value.trim()) return
  reviews.addRating(listing.value.id, stars.value, comment.value.trim())
  comment.value = ''
  stars.value = 5
}

function requestBooking() {
  router.push({ path: '/bookings/new', query: { room: listing.value.title } })
}

function bookViewing() {
  router.push({ path: '/viewings', query: { room: listing.value.title } })
}
</script>

<template>
  <div style="padding: 1rem">
    <h1>{{ listing.title }} <TrustBadge :score="reviews.trustFor(listing)" /></h1>
    <p>
      {{ listing.area }} · RM{{ listing.rent }} / month
      <span v-if="verified" class="verified">✔ Verified landlord</span>
    </p>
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
    <div class="actions">
      <button @click="requestBooking">Request a booking</button>
      <button @click="bookViewing">Book Viewing</button>
    </div>
    <section class="reviews">
      <h2>Reviews</h2>
      <p v-if="listingReviews.length === 0" class="muted">No reviews yet</p>
      <div v-for="r in listingReviews" :key="r.id" class="review">
        <strong>{{ '★'.repeat(r.stars) }}</strong> {{ r.comment }}
      </div>
      <form class="review-form" @submit.prevent="submitReview">
        <select v-model="stars">
          <option v-for="n in 5" :key="n" :value="n">{{ n }} star{{ n > 1 ? 's' : '' }}</option>
        </select>
        <input v-model="comment" placeholder="Write a review" />
        <button type="submit">Post</button>
      </form>
    </section>
  </div>
</template>

<style scoped>
.gallery .main {
  width: 100%;
  max-width: 480px;
  border-radius: 8px;
}

.thumbs {
  display: flex;
  gap: 0.5rem;
  margin-top: 0.5rem;
}

.thumbs img {
  width: 70px;
  height: 50px;
  object-fit: cover;
  border-radius: 4px;
  cursor: pointer;
  opacity: 0.6;
}

.thumbs img.active {
  opacity: 1;
  outline: 2px solid #1a56db;
}

.passport {
  max-width: 360px;
  margin: 1.5rem 0;
}

.row {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  border-bottom: 1px solid #eee;
}

.muted {
  color: #888;
}

.verified {
  color: #2e9e5b;
  font-weight: bold;
  margin-left: 0.5rem;
}

.actions {
  display: flex;
  gap: 0.5rem;
}

.reviews {
  max-width: 480px;
  margin-top: 2rem;
}

.review {
  padding: 0.5rem 0;
  border-bottom: 1px solid #eee;
}

.review-form {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
}

.review-form input {
  flex: 1;
}

input,
select,
button {
  padding: 0.5rem;
  font-size: 1rem;
}
</style>