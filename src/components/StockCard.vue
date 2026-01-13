<template>
  <div
    class="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow cursor-pointer"
    @click="navigateToDetail"
  >
    <div class="flex items-center justify-between mb-4">
      <div>
        <h3 class="text-2xl font-bold text-gray-900">{{ stock.ticker }}</h3>
        <p class="text-sm text-gray-600">{{ stock.company }}</p>
      </div>
      <button
        @click.stop="toggleWatchlist"
        :class="isInWatchlist ? 'text-yellow-500' : 'text-gray-400'"
        class="hover:scale-110 transition-transform"
      >
        <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      </button>
    </div>

    <div class="mb-4">
      <div class="text-lg font-semibold text-blue-600">
        {{ stock.action }}
      </div>
      <div v-if="stock.brokerage" class="text-sm text-gray-600 mt-1">
        {{ stock.brokerage }}
      </div>
    </div>

    <div class="grid grid-cols-2 gap-4 text-sm">
      <div>
        <p class="text-gray-600">Target From</p>
        <p class="font-semibold text-gray-900">{{ stock.target_from }}</p>
      </div>
      <div>
        <p class="text-gray-600">Target To</p>
        <p class="font-semibold text-green-600">{{ stock.target_to }}</p>
      </div>
      <div>
        <p class="text-gray-600">Rating From</p>
        <p class="font-semibold text-gray-900">{{ stock.rating_from }}</p>
      </div>
      <div>
        <p class="text-gray-600">Rating To</p>
        <p class="font-semibold text-gray-900">{{ stock.rating_to }}</p>
      </div>
    </div>

    <div class="mt-4 pt-4 border-t border-gray-200">
      <p class="text-xs text-gray-500">
        Updated: {{ formatDate(stock.time) }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useStockStore } from '../stores/stockStore'
import type { Stock } from '../stores/stockStore'

const props = defineProps<{
  stock: Stock
}>()

const router = useRouter()
const stockStore = useStockStore()

const isInWatchlist = computed(() =>
  stockStore.watchlist.includes(props.stock.ticker)
)

function toggleWatchlist() {
  if (isInWatchlist.value) {
    stockStore.removeFromWatchlist(props.stock.ticker)
  } else {
    stockStore.addToWatchlist(props.stock.ticker)
  }
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString() + ' ' + date.toLocaleTimeString()
}

function navigateToDetail() {
  router.push({ name: 'stock-detail', params: { id: props.stock.id } })
}
</script>
