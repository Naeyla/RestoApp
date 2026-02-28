<template>
    <ion-page>
        <ion-content class="chef-content">

            <div class="container">

                <!-- HEADER -->
                <div class="header">
                    <h1>Kitchen Control</h1>
                    <button class="logout-btn" @click="logout">Logout</button>
                </div>

                <div class="layout">

                    <!-- LEFT -->
                    <div class="left-panel">
                        <h2>Incoming Orders</h2>

                        <div v-for="order in orders" :key="order.id" class="order-card" @click="selectOrder(order)">
                            <div class="order-code">{{ order.kode_order }}</div>
                            <div class="order-meta">Meja {{ order.meja_id }}</div>
                        </div>
                        <h2 style="margin-top:20px;">History</h2>

                        <div v-for="order in history" :key="order.id" class="order-card history"
                            @click="selectOrder(order)">
                            <div class="order-code">{{ order.kode_order }}</div>
                            <div class="order-meta">{{ order.status }}</div>
                        </div>
                    </div>

                    <!-- RIGHT -->
                    <div class="right-panel" v-if="selected">
                        <h2>Order Detail</h2>

                        <div class="info">
                            <p><strong>Kode:</strong> {{ selected.kode_order }}</p>
                            <p><strong>Meja:</strong> {{ selected.meja?.nomor_meja }}</p>
                            <p><strong>Jenis Pesanan:</strong> {{ selected.jenis_pesanan }}</p>
                            <p><strong>Tanggal:</strong> {{ selected.waktu_pesan }}</p>
                            <p><strong>Status:</strong> {{ selected.status }}</p>
                        </div>

                        <hr />

                        <h4>Daftar Menu</h4>

                        <div v-for="item in selected.detail" :key="item.id" class="detail-item">
                            <span>{{ item.menu.nama_menu }}</span>
                            <span>x{{ item.kuantiti }}</span>
                        </div>

                        <hr />

                        <div class="summary">
                            <p><strong>Subtotal:</strong> Rp {{ selected.subtotal }}</p>
                            <p><strong>Pajak:</strong> Rp {{ selected.pajak }}</p>
                            <p><strong>Total:</strong> Rp {{ selected.total }}</p>
                            <p><strong>Metode Pembayaran:</strong> {{ selected.payment?.metode_pembayaran }}</p>
                        </div>

                        <div class="button-group">
                            <button v-if="selected.status === 'pending'" class="start-btn"
                                @click="approveOrder(selected.id)">
                                Start Cooking
                            </button>

                            <button v-if="selected.status === 'processing'" class="complete-btn"
                                @click="completeOrder(selected.id)">
                                Complete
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
import { useRouter } from 'vue-router'
import axios from 'axios'

const router = useRouter()
const orders = ref([])
const history = ref([])
const selected = ref(null)

const loadOrders = async () => {
    const token = localStorage.getItem('token')

    const res1 = await axios.get(
        'http://localhost:8000/api/orders/chef-incoming',
        { headers: { Authorization: `Bearer ${token}` } }
    )

    const res2 = await axios.get(
        'http://localhost:8000/api/orders/chef-history',
        { headers: { Authorization: `Bearer ${token}` } }
    )

    orders.value = res1.data
    history.value = res2.data
}

const selectOrder = (order) => {
    selected.value = order
}

const approveOrder = async (id) => {
    const token = localStorage.getItem('token')

    await axios.post(
        `http://localhost:8000/api/orders/${id}/chef-approve`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
    )

    selected.value = null
    loadOrders()
}

const completeOrder = async (id) => {
    const token = localStorage.getItem('token')

    await axios.post(
        `http://localhost:8000/api/orders/${id}/chef-complete`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
    )

    selected.value = null
    loadOrders()
}

const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    router.push('/login')
}

onMounted(loadOrders)
</script>

<style scoped>
.chef-content {
    --background: linear-gradient(135deg, #f8c8dc, #f3a6c6);
    color: #4a2c3a;
}

.container {
    padding: 30px;
}

.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 25px;
}


h1, h2 {
    color: #6a1b4d;
}

.layout {
    display: flex;
    gap: 30px;
}

.left-panel {
    width: 35%;
}

.right-panel {
    width: 65%;
    background: rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(10px);
    padding: 25px;
    border-radius: 20px;
}

.order-card {
    background: rgba(255, 255, 255, 0.2);
    padding: 15px;
    border-radius: 18px;
    margin-bottom: 12px;
    cursor: pointer;
    transition: 0.3s;
    color: #4a2c3a;
    backdrop-filter: blur(8px);
    border: 1px solid rgba(255,255,255,0.3);
}

.order-card:hover {
    background: rgba(255, 255, 255, 0.35);
    transform: translateY(-4px);
}

.detail-item {
    display: flex;
    justify-content: space-between;
    padding: 8px 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.button-group {
    margin-top: 20px;
    display: flex;
    gap: 15px;
}

.start-btn {
    flex: 1;
    background: #ff9800;
    border: none;
    padding: 12px;
    border-radius: 12px;
    color: white;
    font-weight: 600;
    cursor: pointer;
}

.complete-btn {
    flex: 1;
    background: #4caf50;
    border: none;
    padding: 12px;
    border-radius: 12px;
    color: white;
    font-weight: 600;
    cursor: pointer;
}

.logout-btn {
    background: #ff5252;
    border: none;
    padding: 8px 14px;
    border-radius: 10px;
    color: white;
    cursor: pointer;
}

.order-card.history {
    background: rgba(255, 255, 255, 0.15);
    border: 1px solid rgba(255,255,255,0.25);
}
</style>