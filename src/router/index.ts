import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import StockDetail from '../views/StockDetail.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: Home
        },
        {
            path: '/stock/:id',
            name: 'stock-detail',
            component: StockDetail,
            props: true
        }
    ]
})

export default router
