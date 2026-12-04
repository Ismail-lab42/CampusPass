<script setup>
defineProps({
  listing: { type: Object, required: true },
})
</script>

<template>
  <div class="card">
    <h3>{{ listing.title }}</h3>
    <p>{{ listing.area }}</p>
    <p class="rent">RM{{ listing.rent }} / month</p>
    <p>Trust score: {{ listing.trustScore }}</p>
    <!-- TODO (Ismail): add photo, room type badge, click to open detail -->
  </div>
</template>

<style scoped>
.card { border: 1px solid #ddd; border-radius: 8px; padding: 1rem; }
.rent { font-weight: bold; }
</style>