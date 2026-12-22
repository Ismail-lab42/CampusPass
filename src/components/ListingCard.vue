<script setup>
import { computed } from 'vue'
import { useReviewsStore } from '../stores/reviews'
import TrustBadge from './TrustBadge.vue'

const props = defineProps({ listing: { type: Object, required: true } })
const reviews = useReviewsStore()

const reviewCount = computed(() => reviews.ratingsFor(props.listing.id).length)
</script>

<template>
  <router-link :to="'/listings/' + listing.id" class="card listing">
    <div>
      <p class="card-title">{{ listing.title }}</p>
      <p class="muted meta">{{ listing.area }} · {{ listing.roomType }}</p>
      <p class="muted meta">
        Available {{ listing.availableFrom || 'on request' }} ·
        {{ reviewCount }} review{{ reviewCount === 1 ? '' : 's' }}
      </p>
    </div>

    <div class="right">
      <strong>
        RM{{ listing.rent }}
        <small class="muted"> / month</small>
      </strong>
      <TrustBadge :score="reviews.trustFor(listing)" />
    </div>
  </router-link>
</template>

<style scoped>
.listing {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  text-decoration: none;
  color: inherit;
}

.listing:hover {
  border-color: var(--brand);
}

.meta {
  margin: 0;
  font-size: 0.9rem;
}

.right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.35rem;
}
</style>