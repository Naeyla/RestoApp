<template>
  <ion-page>
    <ion-content class="checkout-content">

      <div class="container">

        <h1 class="title">Checkout</h1>

        <!-- LIST PESANAN -->
        <div class="order-box" v-for="item in cart" :key="item.id">
          <div>
            <h3>{{ item.nama_menu }}</h3>
            <p>{{ item.qty }} x Rp {{ formatPrice(item.harga) }}</p>
          </div>
          <div>
            Rp {{ formatPrice(item.qty * item.harga) }}
          </div>
        </div>

        <!-- FORM -->
        <div class="form-section">

          <label>Nomor Meja</label>
          <input v-model="meja_id" type="number" placeholder="Masukkan nomor meja" />

          <label>Jenis Pesanan</label>
          <select v-model="jenis_pesanan">
            <option value="dine-in">Dine In</option>
            <option value="takeaway">Takeaway</option>
          </select>

          <label>Metode Pembayaran</label>
          <select v-model="metode_pembayaran">
            <option value="cash">Cash</option>
            <option value="qris">QRIS</option>
            <option value="e-wallet">E-Wallet</option>
            <option value="transfer">Transfer</option>
          </select>

        </div>

        <!-- TOTAL -->
        <div class="summary">
          <p>Subtotal: Rp {{ formatPrice(subtotal) }}</p>
          <p>Pajak (10%): Rp {{ formatPrice(pajak) }}</p>
          <h3>Total: Rp {{ formatPrice(total) }}</h3>
        </div>

        <button class="order-btn" @click="submitOrder">
          Pesan
        </button>

      </div>

    </ion-content>
  </ion-page>
</template>

<script setup>
import { ref, computed } from 'vue'
import { IonPage, IonContent } from '@ionic/vue'
import axios from 'axios'
import { useRouter } from 'vue-router'

const router = useRouter()

const cart = ref(JSON.parse(localStorage.getItem('cart') || '[]'))

const meja_id = ref('')
const jenis_pesanan = ref('dine-in')
const metode_pembayaran = ref('cash')

const subtotal = computed(() => {
  return cart.value.reduce((sum, item) => {
    const harga = parseFloat(item.harga) || 0
    const qty = Number(item.quantity) || 0
    return sum + (harga * qty)
  }, 0)
})

const pajak = computed(() => subtotal.value * 0.1)
const total = computed(() => subtotal.value + pajak.value)

const formatPrice = (price) =>
  new Intl.NumberFormat('id-ID').format(price)

const submitOrder = async () => {
  if (!meja_id.value) {
    alert("Isi nomor meja dulu!")
    return
  }

  try {
    await axios.post('http://localhost:8000/api/orders', {
      meja_id: meja_id.value,
      jenis_pesanan: jenis_pesanan.value,
      metode_pembayaran: metode_pembayaran.value,
      items: cart.value
    })

    localStorage.removeItem('cart')
    alert("Pesanan berhasil dikirim!")

    router.push('/login')

  } catch (error) {
    alert("Gagal mengirim pesanan")
  }
}
</script>

<style scoped>
.checkout-content {
  --background: linear-gradient(145deg, #ffe6f2, #ffd6e7);
}

.container {
  padding: 20px;
}

.title {
  color: #7a3e55;
  margin-bottom: 20px;
}

.order-box {
  background: white;
  padding: 12px;
  border-radius: 12px;
  margin-bottom: 10px;
  display: flex;
  justify-content: space-between;
}

.form-section {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

input, select {
  padding: 8px;
  border-radius: 10px;
  border: 1px solid #f4a7bb;
}

.summary {
  margin-top: 20px;
}

.order-btn {
  margin-top: 20px;
  width: 100%;
  padding: 12px;
  border-radius: 20px;
  border: none;
  background: linear-gradient(135deg, #d4637a, #f4a7bb);
  color: white;
  font-weight: bold;
  cursor: pointer;
}

.checkout-content {
  --background: linear-gradient(145deg, #ffe6f2, #ffd6e7);
  --color: #333; /* FIX WARNA TEKS */
}

.container {
  color: #333;
}

h1, h3, p, label {
  color: #7a3e55;
}

input, select {
  color: #333;
  background: white;
}
</style>