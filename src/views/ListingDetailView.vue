<script setup>
import { listings } from '../data/listings'

// TODO (Ismail): read the id from the route instead of using the first listing
const listing = listings[0]
</script>

<template>
  <div style="padding: 1rem">
    <h1>{{ listing.title }}</h1>
    <p>{{ listing.area }} · RM{{ listing.rent }} / month</p>
    <p>Trust score: {{ listing.trustScore }}</p>
    <!-- TODO (Ismail): photo gallery, room passport section, Book Viewing button -->
  </div>
</template>