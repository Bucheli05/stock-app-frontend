import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface Stock {
    id: number
    ticker: string
    target_from: string
    target_to: string
    company: string
    action: string
    brokerage: string
    rating_from: string
    rating_to: string
    time: string
    fetched_at: string
    created_at: string
}

export const useStockStore = defineStore('stock', () => {
    // State
    const stocks = ref<Stock[]>([])
    const loading = ref(false)
    const error = ref<string | null>(null)
    const watchlist = ref<string[]>([])

    // API URL
    const API_URL = 'http://localhost:8080/stocks'

    // Actions
    async function fetchStocks() {
        loading.value = true
        error.value = null
        try {
            const response = await fetch(API_URL)
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`)
            }
            const data = await response.json()
            stocks.value = data
        } catch (e) {
            error.value = e instanceof Error ? e.message : 'Failed to fetch stocks'
            console.error('Error fetching stocks:', e)
        } finally {
            loading.value = false
        }
    }

    // Getters
    const topGainers = computed(() => {
        // Sort by rating changes (upgrades)
        return [...stocks.value]
            .filter(stock => stock.action.includes('raised') || stock.action.includes('upgrade'))
            .slice(0, 5)
    })

    const topLosers = computed(() => {
        // Sort by rating changes (downgrades)
        return [...stocks.value]
            .filter(stock => stock.action.includes('lowered') || stock.action.includes('downgrade'))
            .slice(0, 5)
    })

    const watchlistStocks = computed(() => {
        return stocks.value.filter(stock => watchlist.value.includes(stock.ticker))
    })

    // Actions
    function addToWatchlist(ticker: string) {
        if (!watchlist.value.includes(ticker)) {
            watchlist.value.push(ticker)
        }
    }

    function removeFromWatchlist(ticker: string) {
        const index = watchlist.value.indexOf(ticker)
        if (index > -1) {
            watchlist.value.splice(index, 1)
        }
    }

    return {
        stocks,
        loading,
        error,
        watchlist,
        topGainers,
        topLosers,
        watchlistStocks,
        fetchStocks,
        addToWatchlist,
        removeFromWatchlist
    }
})
