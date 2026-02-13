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

export interface EODData {
    open: number
    high: number
    low: number
    close: number
    volume: number
    adj_high: number
    adj_low: number
    adj_close: number
    adj_open: number
    adj_volume: number
    split_factor: number
    dividend: number
    symbol: string
    exchange: string
    date: string
}

export const useStockStore = defineStore('stock', () => {
    // State
    const stocks = ref<Stock[]>([])
    const loading = ref(false)
    const error = ref<string | null>(null)
    const watchlist = ref<string[]>([])
    const selectedStockEOD = ref<EODData | null>(null)
    const eodLoading = ref(false)
    const eodError = ref<string | null>(null)

    // API URL
    const API_URL = 'http://localhost:8080/stocks'
    const STOCK_EOD_URL = 'http://localhost:8080/stock'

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

    // Fetch EOD data for a specific stock symbol
    async function fetchStockEOD(symbol: string) {
        eodLoading.value = true
        eodError.value = null
        selectedStockEOD.value = null
        try {
            const response = await fetch(`${STOCK_EOD_URL}/${symbol}`)
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`)
            }
            const data = await response.json()
            selectedStockEOD.value = data
        } catch (e) {
            eodError.value = e instanceof Error ? e.message : `Failed to fetch EOD data for ${symbol}`
            console.error('Error fetching EOD data:', e)
        } finally {
            eodLoading.value = false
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
        selectedStockEOD,
        eodLoading,
        eodError,
        fetchStocks,
        fetchStockEOD,
        addToWatchlist,
        removeFromWatchlist
    }
})
