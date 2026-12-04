<script setup>
import { listings } from '../data/listings.js'
import ListingCard from '../components/ListingCard.vue'
</script>

<template>
  <div style="padding: 1rem">
    <h1>Find a Room</h1>
    <!-- TODO (Ismail): make this a responsive grid with CSS grid -->
    <ListingCard v-for="item in listings" :key="item.id" :listing="item" />
  </div>
</template>