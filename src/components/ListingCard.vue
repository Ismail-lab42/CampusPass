<script setup>
import { useReviewsStore } from '../stores/reviews'
import TrustBadge from './TrustBadge.vue'

defineProps({ listing: { type: Object, required: true } })
const reviews = useReviewsStore()
</script>

<template>
  <router-link :to="'/listings/' + listing.id" class="card">
    <div>
      <strong>{{ listing.title }}</strong>
      <p>{{ listing.area }} · {{ listing.roomType }}</p>
    </div>
    <div class="right">
      <span>RM{{ listing.rent }} / month</span>
      <TrustBadge :score="reviews.trustFor(listing)" />
    </div>
  </router-link>
</template>

<style scoped>
.card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.9rem 1rem;
  margin-bottom: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  color: inherit;
  text-decoration: none;
}

.card p {
  margin: 0.25rem 0 0;
  color: #666;
  font-size: 0.9rem;
}

.right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.35rem;
}
</style>