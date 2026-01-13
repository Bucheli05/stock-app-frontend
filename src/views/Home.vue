<template>
  <div>
    <!-- Search Bar -->
    <div class="mb-8">
      <div class="bg-white rounded-lg shadow p-6">
        <div class="relative">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search by ticker or company name..."
            class="w-full px-4 py-3 pl-12 pr-4 text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          />
          <svg
            class="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <div v-if="searchQuery" class="absolute right-4 top-1/2 transform -translate-y-1/2">
            <button
              @click="searchQuery = ''"
              class="text-gray-400 hover:text-gray-600"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fill-rule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clip-rule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>
        <p v-if="searchQuery" class="mt-2 text-sm text-gray-600">
          Found {{ filteredStocks.length }} result(s)
        </p>
      </div>
    </div>

    <!-- Market Stats -->
    <div class="mb-8">
      <MarketOverview
        :total-stocks="stockStore.stocks.length"
        :gainers-count="gainersCount"
        :losers-count="losersCount"
      />
    </div>

    <!-- Watchlist Section -->
    <div v-if="stockStore.watchlistStocks.length > 0" class="mb-8">
      <StockList
        title="My Watchlist"
        :stocks="stockStore.watchlistStocks"
      />
    </div>

    <!-- Top Movers Section -->
    <div v-if="!searchQuery" class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <StockList
        title="Top Gainers"
        :stocks="stockStore.topGainers"
      />
      <StockList
        title="Top Losers"
        :stocks="stockStore.topLosers"
      />
    </div>

    <!-- All Stocks Grid -->
    <div class="mb-6">
      <h2 class="text-2xl font-bold text-gray-900 mb-4">
        {{ searchQuery ? 'Search Results' : 'All Stocks' }}
      </h2>
    </div>
    <div v-if="filteredStocks.length === 0" class="bg-white rounded-lg shadow p-12 text-center">
      <p class="text-gray-600 mb-4">
        {{ searchQuery ? 'No stocks found matching your search.' : 'No stocks available. Click "Refresh Data" to fetch stocks from the API.' }}
      </p>
    </div>
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <StockCard
        v-for="stock in filteredStocks.slice(0, 20)"
        :key="stock.id"
        :stock="stock"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useStockStore } from '../stores/stockStore'
import StockCard from '../components/StockCard.vue'
import StockList from '../components/StockList.vue'
import MarketOverview from '../components/MarketOverview.vue'

const stockStore = useStockStore()
const searchQuery = ref('')

const filteredStocks = computed(() => {
  if (!searchQuery.value.trim()) {
    return stockStore.stocks
  }

  const query = searchQuery.value.toLowerCase().trim()
  return stockStore.stocks.filter(stock =>
    stock.ticker.toLowerCase().includes(query) ||
    stock.company.toLowerCase().includes(query)
  )
})

const gainersCount = computed(() => stockStore.topGainers.length)
const losersCount = computed(() => stockStore.topLosers.length)
</script>
