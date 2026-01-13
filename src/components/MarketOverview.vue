<template>
  <div class="bg-white rounded-lg shadow p-6">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl font-bold text-gray-900">Market Overview</h2>
      <span class="text-sm text-gray-600">Last updated: {{ currentTime }}</span>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div class="p-4 rounded-lg bg-linear-to-br from-green-50 to-green-100 border border-green-200">
        <div class="flex items-center gap-2 mb-2">
          <div class="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
            <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M5.293 7.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L6.707 7.707a1 1 0 01-1.414 0z" clip-rule="evenodd" />
            </svg>
          </div>
          <span class="text-sm font-semibold text-green-800">Gainers</span>
        </div>
        <div class="text-3xl font-bold text-green-800">{{ gainersCount }}</div>
        <div class="text-sm text-green-700 mt-1">Stocks up today</div>
      </div>

      <div class="p-4 rounded-lg bg-linear-to-br from-red-50 to-red-100 border border-red-200">
        <div class="flex items-center gap-2 mb-2">
          <div class="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center">
            <svg class="w-5 h-5 text-white rotate-180" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M5.293 7.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L6.707 7.707a1 1 0 01-1.414 0z" clip-rule="evenodd" />
            </svg>
          </div>
          <span class="text-sm font-semibold text-red-800">Losers</span>
        </div>
        <div class="text-3xl font-bold text-red-800">{{ losersCount }}</div>
        <div class="text-sm text-red-700 mt-1">Stocks down today</div>
      </div>

      <div class="p-4 rounded-lg bg-linear-to-br from-purple-50 to-purple-100 border border-purple-200">
        <div class="flex items-center gap-2 mb-2">
          <div class="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center">
            <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
            </svg>
          </div>
          <span class="text-sm font-semibold text-purple-800">Total Stocks</span>
        </div>
        <div class="text-3xl font-bold text-purple-800">{{ totalStocks }}</div>
        <!-- <div class="text-sm text-purple-700 mt-1">In your portfolio</div> -->
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps<{
  totalStocks: number
  gainersCount: number
  losersCount: number
}>()

const currentTime = ref('')

function updateTime() {
  const now = new Date()
  currentTime.value = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })
}

let interval: number

onMounted(() => {
  updateTime()
  interval = setInterval(updateTime, 1000)
})

onUnmounted(() => {
  clearInterval(interval)
})
</script>
