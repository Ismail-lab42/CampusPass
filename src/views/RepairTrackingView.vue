<script setup>
const steps = ['Reported', 'Acknowledged', 'In Progress', 'Resolved', 'Closed']

// TODO (Nabila): take this from the ticket instead of hardcoding it
const currentStatus = 'In Progress'
const currentIndex = steps.indexOf(currentStatus)
</script>

<template>
  <div class="tracking">
    <h1>Ceiling fan not working</h1>
    <ol>
      <li
        v-for="(step, i) in steps"
        :key="step"
        :class="{ done: i < currentIndex, current: i === currentIndex }"
      >
        {{ step }}
      </li>
    </ol>
    <!-- TODO (Nabila): show the time of each step and the Confirm Fixed / Not Fixed buttons -->
  </div>
</template>

<style scoped>
.tracking { max-width: 360px; margin: 2rem auto; }
ol { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 0.75rem; }
li { padding: 0.6rem; border-left: 4px solid #ccc; color: #888; }
li.done { border-color: #2e9e5b; color: #2e9e5b; }
li.current { border-color: #e6a700; color: black; font-weight: bold; }
</style>