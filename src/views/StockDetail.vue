<template>
  <div>
    <!-- Back Button -->
    <button
      @click="router.back()"
      class="mb-6 flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
      </svg>
      Back to Dashboard
    </button>

    <!-- Loading State -->
    <div v-if="!stock" class="text-center py-12">
      <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      <p class="mt-4 text-gray-600">Loading stock details...</p>
    </div>

    <!-- Stock Detail Content -->
    <div v-else>
      <!-- Header Card -->
      <div class="bg-white rounded-lg shadow p-8 mb-6">
        <div class="flex items-start justify-between">
          <div class="flex-1">
            <div class="flex items-center gap-4 mb-2">
              <h1 class="text-4xl font-bold text-gray-900">{{ stock.ticker }}</h1>
              <button
                @click="toggleWatchlist"
                :class="isInWatchlist ? 'text-yellow-500' : 'text-gray-400'"
                class="hover:scale-110 transition-transform"
              >
                <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </button>
            </div>
            <h2 class="text-2xl text-gray-600 mb-4">{{ stock.company }}</h2>

            <div class="inline-block px-4 py-2 bg-blue-50 text-blue-700 rounded-lg font-semibold text-lg">
              {{ stock.action }}
            </div>
          </div>
        </div>
      </div>

      <!-- Details Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <!-- Price Targets Card -->
        <div class="bg-white rounded-lg shadow p-6">
          <h3 class="text-xl font-bold text-gray-900 mb-4">Price Targets</h3>
          <div class="space-y-4">
            <div>
              <p class="text-sm text-gray-600 mb-1">Previous Target</p>
              <p class="text-3xl font-bold text-gray-900">{{ stock.target_from }}</p>
            </div>
            <div class="flex items-center justify-center">
              <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <div>
              <p class="text-sm text-gray-600 mb-1">New Target</p>
              <p class="text-3xl font-bold text-green-600">{{ stock.target_to }}</p>
            </div>
          </div>
        </div>

        <!-- Ratings Card -->
        <div class="bg-white rounded-lg shadow p-6">
          <h3 class="text-xl font-bold text-gray-900 mb-4">Analyst Ratings</h3>
          <div class="space-y-4">
            <div>
              <p class="text-sm text-gray-600 mb-1">Previous Rating</p>
              <p class="text-2xl font-bold text-gray-900">{{ stock.rating_from }}</p>
            </div>
            <div class="border-t border-gray-200 my-4"></div>
            <div>
              <p class="text-sm text-gray-600 mb-1">Current Rating</p>
              <p class="text-2xl font-bold text-blue-600">{{ stock.rating_to }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Additional Information Card -->
      <div class="bg-white rounded-lg shadow p-6">
        <h3 class="text-xl font-bold text-gray-900 mb-4">Additional Information</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p class="text-sm text-gray-600 mb-1">Brokerage</p>
            <p class="text-lg font-semibold text-gray-900">
              {{ stock.brokerage || 'N/A' }}
            </p>
          </div>
          <div>
            <p class="text-sm text-gray-600 mb-1">Action Type</p>
            <p class="text-lg font-semibold text-gray-900">{{ stock.action }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600 mb-1">Analysis Date</p>
            <p class="text-lg font-semibold text-gray-900">{{ formatDate(stock.time) }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600 mb-1">Last Updated</p>
            <p class="text-lg font-semibold text-gray-900">{{ formatDate(stock.fetched_at) }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useStockStore } from '../stores/stockStore'

const router = useRouter()
const route = useRoute()
const stockStore = useStockStore()

const stock = computed(() => {
  const id = Number(route.params.id)
  return stockStore.stocks.find(s => s.id === id)
})

const isInWatchlist = computed(() =>
  stock.value ? stockStore.watchlist.includes(stock.value.ticker) : false
)

function toggleWatchlist() {
  if (stock.value) {
    if (isInWatchlist.value) {
      stockStore.removeFromWatchlist(stock.value.ticker)
    } else {
      stockStore.addToWatchlist(stock.value.ticker)
    }
  }
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

// Fetch stocks if not already loaded
onMounted(() => {
  if (stockStore.stocks.length === 0) {
    stockStore.fetchStocks()
  }
})

// Watch for stock not found and redirect
watch(
  () => stock.value,
  (newStock) => {
    if (newStock === undefined && stockStore.stocks.length > 0) {
      router.push('/')
    }
  },
  { immediate: true }
)
</script>
