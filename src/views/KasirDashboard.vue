<template>
    <ion-page>
        <ion-content fullscreen>
            <div class="kasir-wrapper">

                <div class="header">
                    <h1>Kasir Dashboard</h1>
                    <button class="logout-btn" @click="logout">Logout</button>
                </div>

                <div class="layout">

                    <!-- LEFT -->
                    <div class="left-panel">

                        <h2>Incoming Orders</h2>

                        <div v-for="order in incoming" :key="order.id" class="order-item" @click="selectOrder(order)">
                            {{ order.kode_order }} - Meja {{ order.meja_id }}
                        </div>

                        <h2 style="margin-top:20px;">History Orders</h2>

                        <div v-for="order in history" :key="order.id" class="order-item history"
                            @click="selectOrder(order)">
                            {{ order.kode_order }} - {{ order.payment.status }}
                        </div>

                    </div>

                    <!-- RIGHT -->
                    <div class="right-panel" v-if="selected">

                        <h2>Detail Order</h2>

                        <p>Kode: {{ selected.kode_order }}</p>
                        <p>Meja: {{ selected.meja_id }}</p>
                        <p>Status: {{ selected.status }}</p>
                        <p>Tanggal: {{ selected.payment?.waktu_bayar }}</p>

                        <div v-for="item in selected.details" :key="item.id" class="detail-item">
                            {{ item.menu.nama_menu }} x {{ item.kuantiti }}
                        </div>

                        <h3>Total: Rp {{ formatPrice(selected.total) }}</h3>

                        <div v-if="selected.payment?.status === 'pending'" class="button-group">
                            <button class="cancel" @click="cancelOrder(selected.id)">
                                Cancel
                            </button>

                            <button class="approve" @click="approvePayment(selected.id)">
                                Approve Payment
                            </button>
                        </div>

                    </div>

                </div>

            </div>
        </ion-content>
    </ion-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { IonPage, IonContent } from '@ionic/vue'
import axios from 'axios'
import { useRouter } from 'vue-router'

const router = useRouter()

const logout = async () => {
    try {
        const token = localStorage.getItem('token')

        await axios.post(
            'http://localhost:8000/api/logout',
            {},
            { headers: { Authorization: `Bearer ${token}` } }
        )
    } catch (e) {
        console.log('Logout API error, lanjut hapus local')
    }

    localStorage.removeItem('token')
    localStorage.removeItem('user')

    router.push('/login')
}

const incoming = ref([])
const history = ref([])
const selected = ref(null)

const loadData = async () => {
    const token = localStorage.getItem('token')

    const res1 = await axios.get(
        'http://localhost:8000/api/orders/incoming',
        { headers: { Authorization: `Bearer ${token}` } }
    )
    incoming.value = res1.data

    const res2 = await axios.get(
        'http://localhost:8000/api/orders/history',
        { headers: { Authorization: `Bearer ${token}` } }
    )
    history.value = res2.data
}

const selectOrder = (order) => {
    selected.value = order
}

const approvePayment = async (id) => {
    const token = localStorage.getItem('token')

    await axios.post(
        `http://localhost:8000/api/orders/${id}/approve-payment`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
    )

    selected.value = null
    loadData()
}

const cancelOrder = async (id) => {
    const token = localStorage.getItem('token')

    await axios.post(
        `http://localhost:8000/api/orders/${id}/cancel`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
    )

    selected.value = null
    loadData()
}

const formatPrice = (price) =>
    new Intl.NumberFormat('id-ID').format(price)

onMounted(loadData)
</script>

<style scoped>
.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
}

.logout-btn {
    background: #333;
    color: white;
    border: none;
    padding: 8px 14px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 14px;
}

.logout-btn:hover {
    opacity: 0.8;
}

.kasir-wrapper {
    min-height: 100vh;
    background: linear-gradient(135deg, #ffe6f2, #ffd6e7);
    padding: 30px;
    color: #333;
}

h1 {
    color: #7a3e55;
    margin-bottom: 25px;
}

.layout {
    display: flex;
    gap: 25px;
}

.left-panel {
    width: 35%;
    background: white;
    padding: 20px;
    border-radius: 20px;
    box-shadow: 0 8px 20px rgba(212, 99, 122, 0.15);
}

.right-panel {
    width: 65%;
    background: white;
    padding: 25px;
    border-radius: 20px;
    box-shadow: 0 8px 20px rgba(212, 99, 122, 0.15);
}

.order-item {
    background: #ffd6e7;
    padding: 12px;
    margin-bottom: 10px;
    border-radius: 15px;
    cursor: pointer;
    transition: 0.2s;
    font-weight: 500;
}

.order-item:hover {
    transform: scale(1.03);
    background: #fbb6ce;
}

.order-item.history {
    background: #f2f2f2;
}

.detail-item {
    margin: 8px 0;
}

.button-group {
    margin-top: 25px;
    display: flex;
    gap: 15px;
}

.cancel {
    flex: 1;
    background: #ff6b6b;
    color: white;
    border: none;
    padding: 12px;
    border-radius: 15px;
    font-weight: bold;
    cursor: pointer;
}

.approve {
    flex: 1;
    background: #4caf50;
    color: white;
    border: none;
    padding: 12px;
    border-radius: 15px;
    font-weight: bold;
    cursor: pointer;
}
</style>