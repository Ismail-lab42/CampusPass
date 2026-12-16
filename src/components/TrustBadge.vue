<script setup>
import { computed } from 'vue'

const props = defineProps({ score: { type: Number, default: 0 } })

const level = computed(() => (props.score >= 80 ? 'high' : props.score >= 50 ? 'mid' : 'low'))
</script>

<template>
  <span class="badge" :class="level">Trust {{ score }}</span>
</template>

<style scoped>
.badge { padding: 0.2rem 0.6rem; border-radius: 999px; font-size: 0.85rem; color: white; }
.high { background: #2e9e5b; }
.mid { background: #e6a700; }
.low { background: #c0392b; }
</style>