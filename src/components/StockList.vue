<template>
  <div class="bg-white rounded-lg shadow p-6">
    <h2 class="text-xl font-bold text-gray-900 mb-4">{{ title }}</h2>

    <div v-if="stocks.length === 0" class="text-gray-500 text-center py-8">
      No stocks to display
    </div>

    <div v-else class="space-y-3">
      <div
        v-for="stock in stocks"
        :key="stock.id"
        @click="navigateToDetail(stock.id)"
        class="flex items-center justify-between p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer"
      >
        <div class="flex-1">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
              {{ stock.ticker.charAt(0) }}
            </div>
            <div>
              <h3 class="font-semibold text-gray-900">{{ stock.ticker }}</h3>
              <p class="text-sm text-gray-600">{{ stock.company }}</p>
            </div>
          </div>
        </div>

        <div class="text-right">
          <div class="font-semibold text-gray-900">
            {{ stock.target_to }}
          </div>
          <div class="text-sm font-medium text-blue-600">
            {{ stock.action }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import type { Stock } from '../stores/stockStore'

defineProps<{
  title: string
  stocks: Stock[]
}>()

const router = useRouter()

function navigateToDetail(id: number) {
  router.push({ name: 'stock-detail', params: { id } })
}
</script>
