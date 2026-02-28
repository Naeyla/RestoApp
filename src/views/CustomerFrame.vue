<template>
    <ion-page>
        <ion-content class="menu-content">

            <div class="menu-container">

                <!-- TOP BAR -->
                <div class="top-bar">
                    <button class="back-btn" @click="router.push('/login')">
                        ← Back
                    </button>
                </div>

                <h1 class="title">Menu Maison Shora</h1>

                <!-- Search + Filter -->
                <div class="filter-bar">
                    <input v-model="search" type="text" placeholder="Cari menu..." class="search-input" />
                </div>

                <!-- MENU GRID -->
                <div class="menu-grid">
                    <div v-for="item in filteredMenu" :key="item.id" class="menu-box">
                        <h3>{{ item.nama_menu }}</h3>
                        <p class="price">Rp {{ formatPrice(item.harga) }}</p>
                        <p class="stock">Stok: {{ item.stok }}</p>
                        <p v-if="item.stok === 0" style="color:#c2185b; font-size:13px;">
                            Stok Habis
                        </p>

                        <div class="qty-container">
                            <button v-if="getQty(item.id) > 0" class="qty-btn" @click="decreaseQty(item)">
                                -
                            </button>

                            <span v-if="getQty(item.id) > 0" class="qty-number">
                                {{ getQty(item.id) }}
                            </span>

                            <button class="qty-btn" @click="addToCart(item)"
                                :disabled="item.stok === 0 || item.stok <= getQty(item.id)">
                                +
                            </button>
                        </div>

                    </div>
                </div>

            </div>

            <!-- FLOATING CART -->
            <div v-if="cart.length > 0" class="cart-floating" @click="goToCheckout">
                🛒 Checkout ({{ totalItems }})
            </div>

        </ion-content>
    </ion-page>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { IonPage, IonContent } from '@ionic/vue'
import axios from 'axios'
import { useRouter } from 'vue-router'

const router = useRouter()

const menuList = ref([])
const search = ref('')
const cart = ref([])

onMounted(async () => {
    await fetchMenu()
})

const fetchMenu = async () => {
    const res = await axios.get('http://localhost:8000/api/menus')
    menuList.value = res.data
}


const filteredMenu = computed(() => {
    return menuList.value.filter(item =>
        item.nama_menu
            .toLowerCase()
            .includes(search.value.toLowerCase())
    )
})

const addToCart = (item) => {
    const existing = cart.value.find(i => i.id === item.id)

    if (existing) {
        if (existing.quantity < item.stok) {
            existing.quantity++
        }
    } else {
        if (item.stok > 0) {
            cart.value.push({
                id: item.id,
                nama_menu: item.nama_menu,
                harga: item.harga,
                stok: item.stok,
                quantity: 1
            })
        }
    }
}

const decreaseQty = (item) => {
    const existing = cart.value.find(i => i.id === item.id)
    if (!existing) return

    if (existing.quantity > 1) {
        existing.quantity--
    } else {
        cart.value = cart.value.filter(i => i.id !== item.id)
    }
}

const getQty = (id) => {
    const found = cart.value.find(i => i.id === id)
    return found ? found.quantity : 0
}

const totalItems = computed(() => {
    return cart.value.reduce((sum, item) => sum + item.quantity, 0)
})

const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID').format(price)
}

const goToCheckout = () => {
    localStorage.setItem('cart', JSON.stringify(cart.value))
    router.push('/checkout')
}
</script>

<style scoped>
.menu-content {
    --background: linear-gradient(145deg, #ffe6f2, #ffd6e7);
}

.menu-container {
    padding: 20px;
}

.top-bar {
    margin-bottom: 10px;
}

.back-btn {
    background: none;
    border: none;
    color: #7a3e55;
    font-weight: 600;
    cursor: pointer;
}

.title {
    font-size: 26px;
    color: #7a3e55;
    margin-bottom: 20px;
}

.filter-bar {
    display: flex;
    gap: 12px;
    margin-bottom: 25px;
}

.qty-btn:disabled {
    background: #e5c5cf;
    cursor: not-allowed;
    opacity: 0.6;
}

.search-input {
    flex: 1;
    padding: 10px;
    border-radius: 12px;
    border: 1px solid #e7a6b7;
    background: white;
    color: #5a2e3f;
    font-weight: 500;
}

.search-input::placeholder {
    color: #c48aa0;
}

.category-select {
    flex: 1;
    padding: 10px;
    border-radius: 12px;
    border: 1px solid #f4a7bb;
    background: white;
}

.menu-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
}

.menu-box {
    background: white;
    padding: 16px;
    border-radius: 16px;
    box-shadow: 0 6px 18px rgba(212, 99, 122, 0.15);
}

.price {
    color: #d4637a;
    font-weight: 600;
}

.stock {
    font-size: 13px;
    color: #888;
}

.qty-container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    margin-top: 10px;
}

.qty-btn {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    border: none;
    background: #d4637a;
    color: white;
    font-weight: bold;
    cursor: pointer;
}

.qty-number {
    font-weight: bold;
    color: #7a3e55;
}

.cart-floating {
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: linear-gradient(135deg, #d4637a, #f4a7bb);
    padding: 12px 18px;
    border-radius: 30px;
    color: white;
    font-weight: bold;
    cursor: pointer;
}

.menu-box h3 {
    color: #7a3e55 !important;
    font-weight: 600;
}
</style>