<template>
  <ion-page>
    <ion-content class="login-content" :fullscreen="true">
      <div class="login-bg">
        <!-- Decorative ornaments -->
        <div class="ornament ornament-tl">✿</div>
        <div class="ornament ornament-tr">❀</div>
        <div class="ornament ornament-bl">❀</div>
        <div class="ornament ornament-br">✿</div>

        <div class="login-card" :class="{ 'card-visible': isVisible }">
          <!-- Vintage border accent -->
          <div class="card-accent-top"></div>

          <div class="card-inner">
            <!-- Logo / Brand -->
            <div class="brand-section">
              <div class="brand-icon">🏠</div>
              <h1 class="brand-title">Maison Shora</h1>
              <p class="brand-subtitle">Login</p>
              <div class="divider">
                <span class="divider-ornament">✦</span>
              </div>
            </div>

            <!-- Form -->
            <div class="form-section">
              <div class="input-group" :class="{ 'input-focused': emailFocused }">
                <label class="input-label">Email</label>
                <div class="input-wrapper">
                  <span class="input-icon">✉</span>
                  <input v-model="email" type="email" class="vintage-input" placeholder="masukkan email anda"
                    @focus="emailFocused = true" @blur="emailFocused = false" />
                </div>
              </div>

              <div class="input-group" :class="{ 'input-focused': passwordFocused }">
                <label class="input-label">Password</label>
                <div class="input-wrapper">
                  <span class="input-icon">🔒</span>
                  <input v-model="password" type="password" class="vintage-input" placeholder="masukkan password anda"
                    @focus="passwordFocused = true" @blur="passwordFocused = false" @keyup.enter="handleLogin" />
                </div>
              </div>

              <p v-if="error" class="error-msg">{{ error }}</p>

              <button class="login-btn" @click="handleLogin" :disabled="isLoading">
                <span v-if="!isLoading">Masuk</span>
                <span v-else class="loading-dots">
                  <span>.</span><span>.</span><span>.</span>
                </span>
              </button>

              <p class="guest-link" @click="goGuest">
                Continue as a guest
              </p>
            </div>

            <!-- Footer -->
            <div class="card-footer">
              <p class="footer-text">✿ Selamat datang kembali ✿</p>
            </div>
          </div>

          <div class="card-accent-bottom"></div>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup>
import { IonPage, IonContent } from '@ionic/vue'
import { ref, onMounted } from 'vue'
import { login } from '@/services/authService'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const error = ref('')
const isLoading = ref(false)
const isVisible = ref(false)
const emailFocused = ref(false)
const passwordFocused = ref(false)
const router = useRouter()

onMounted(() => {
  setTimeout(() => {
    isVisible.value = true
  }, 100)
})


const goGuest = () => {
  router.push({ name: 'Customer' })
}

const handleLogin = async () => {
  if (!email.value || !password.value) {
    error.value = 'Email dan password harus diisi'
    return
  }
  isLoading.value = true
  error.value = ''
  try {
    const res = await login(email.value, password.value)
    localStorage.setItem('token', res.token)
    localStorage.setItem('user', JSON.stringify(res.user))

    // Route based on role
    if (res.user) {

      if (res.user.role === 'owner') {
        router.push('/owner')

      } else if (res.user.role === 'kasir') {
        router.push('/kasir')

      } else if (res.user.role === 'chef') {
        router.push('/chef')

      } else {
        router.push('/home')
      }

    }
  } catch (err) {
    error.value = 'Email atau password salah'
  } finally {
    isLoading.value = false
  }

}
</script>

<style scoped>
/* ── Color Palette ── */
:root {
  --pink-50: #FFF0F5;
  --pink-100: #FADADD;
  --pink-200: #F8C8DC;
  --pink-300: #F4A7BB;
  --pink-400: #E8849A;
  --pink-500: #D4637A;
  --cream: #FDF5E6;
  --warm-white: #FFFAF5;
  --text-dark: #5C3D4A;
  --text-muted: #9B7A87;
  --gold-accent: #C9A96E;
}

/* ── Guest Link ── */
.guest-link {
  text-align: center;
  margin-top: 16px;
  font-family: 'Inter', sans-serif;
  font-size: 0.85rem;
  color: #9B7A87;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: underline;
  text-decoration-color: transparent;
}

.guest-link:hover {
  color: #D4637A;
  text-decoration-color: #D4637A;
  transform: translateY(-1px);
}

/* ── Background ── */
.login-content {
  --background: transparent;
}

.login-bg {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(145deg, #FADADD 0%, #F8C8DC 30%, #FDF5E6 60%, #FADADD 100%);
  background-size: 400% 400%;
  animation: gradientShift 12s ease infinite;
  position: relative;
  overflow: hidden;
  padding: 20px;
}

.login-bg::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background:
    radial-gradient(circle at 20% 30%, rgba(248, 200, 220, 0.4) 0%, transparent 50%),
    radial-gradient(circle at 80% 70%, rgba(253, 245, 230, 0.5) 0%, transparent 50%),
    radial-gradient(circle at 50% 50%, rgba(244, 167, 187, 0.2) 0%, transparent 60%);
  pointer-events: none;
}

@keyframes gradientShift {

  0%,
  100% {
    background-position: 0% 50%;
  }

  50% {
    background-position: 100% 50%;
  }
}

/* ── Ornaments ── */
.ornament {
  position: absolute;
  font-size: 3rem;
  opacity: 0.15;
  animation: floatOrnament 6s ease-in-out infinite;
  color: #D4637A;
  z-index: 0;
}

.ornament-tl {
  top: 5%;
  left: 5%;
  animation-delay: 0s;
}

.ornament-tr {
  top: 5%;
  right: 5%;
  animation-delay: 1.5s;
}

.ornament-bl {
  bottom: 5%;
  left: 5%;
  animation-delay: 3s;
}

.ornament-br {
  bottom: 5%;
  right: 5%;
  animation-delay: 4.5s;
}

@keyframes floatOrnament {

  0%,
  100% {
    transform: translateY(0) rotate(0deg);
  }

  50% {
    transform: translateY(-15px) rotate(10deg);
  }
}

/* ── Card ── */
.login-card {
  width: 100%;
  max-width: 420px;
  position: relative;
  z-index: 1;
  opacity: 0;
  transform: translateY(30px) scale(0.95);
  transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}

.login-card.card-visible {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.card-accent-top,
.card-accent-bottom {
  height: 4px;
  border-radius: 2px 2px 0 0;
  background: linear-gradient(90deg, transparent, #D4637A, #C9A96E, #D4637A, transparent);
}

.card-accent-bottom {
  border-radius: 0 0 2px 2px;
}

.card-inner {
  background: rgba(255, 255, 255, 0.75);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-left: 1px solid rgba(255, 255, 255, 0.6);
  border-right: 1px solid rgba(255, 255, 255, 0.6);
  padding: 40px 32px;
}

/* ── Brand ── */
.brand-section {
  text-align: center;
  margin-bottom: 32px;
}

.brand-icon {
  font-size: 2.5rem;
  margin-bottom: 8px;
  animation: pulse 3s ease-in-out infinite;
}

@keyframes pulse {

  0%,
  100% {
    transform: scale(1);
  }

  50% {
    transform: scale(1.05);
  }
}

.brand-title {
  font-family: 'Playfair Display', serif;
  font-size: 2rem;
  font-weight: 700;
  color: #5C3D4A;
  margin: 0;
  letter-spacing: 2px;
}

.brand-subtitle {
  font-family: 'Inter', sans-serif;
  font-size: 0.85rem;
  color: #9B7A87;
  margin: 4px 0 0 0;
  letter-spacing: 4px;
  text-transform: uppercase;
  font-weight: 300;
}

/* ── Divider ── */
.divider {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 16px;
  position: relative;
}

.divider::before,
.divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, #D4637A60, transparent);
  max-width: 80px;
}

.divider-ornament {
  margin: 0 12px;
  color: #C9A96E;
  font-size: 0.75rem;
}

/* ── Form ── */
.form-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.input-group {
  position: relative;
}

.input-label {
  display: block;
  font-family: 'Inter', sans-serif;
  font-size: 0.8rem;
  font-weight: 500;
  color: #9B7A87;
  margin-bottom: 6px;
  letter-spacing: 1px;
  text-transform: uppercase;
  transition: color 0.3s ease;
}

.input-focused .input-label {
  color: #D4637A;
}

.input-wrapper {
  display: flex;
  align-items: center;
  background: rgba(255, 240, 245, 0.6);
  border: 1.5px solid rgba(212, 99, 122, 0.15);
  border-radius: 12px;
  padding: 0 14px;
  transition: all 0.3s ease;
}

.input-focused .input-wrapper {
  border-color: #D4637A;
  background: rgba(255, 240, 245, 0.9);
  box-shadow: 0 0 0 3px rgba(212, 99, 122, 0.1);
}

.input-icon {
  font-size: 1rem;
  margin-right: 10px;
  opacity: 0.6;
  transition: opacity 0.3s ease;
}

.input-focused .input-icon {
  opacity: 1;
}

.vintage-input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-family: 'Inter', sans-serif;
  font-size: 0.95rem;
  color: #5C3D4A;
  padding: 14px 0;
}

.vintage-input::placeholder {
  color: #C4A3AE;
  font-style: italic;
  font-size: 0.85rem;
}

/* ── Error ── */
.error-msg {
  font-family: 'Inter', sans-serif;
  font-size: 0.8rem;
  color: #C94C60;
  text-align: center;
  margin: 0;
  padding: 8px 12px;
  background: rgba(201, 76, 96, 0.08);
  border-radius: 8px;
  border: 1px solid rgba(201, 76, 96, 0.15);
}

/* ── Button ── */
.login-btn {
  width: 100%;
  padding: 15px;
  border: none;
  border-radius: 12px;
  background: linear-gradient(135deg, #D4637A, #C9A96E);
  color: white;
  font-family: 'Playfair Display', serif;
  font-size: 1.1rem;
  font-weight: 600;
  letter-spacing: 2px;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  margin-top: 4px;
}

.login-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(212, 99, 122, 0.35);
}

.login-btn:active:not(:disabled) {
  transform: translateY(0);
}

.login-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.login-btn::after {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.5s ease;
}

.login-btn:hover:not(:disabled)::after {
  left: 100%;
}

/* ── Loading Dots ── */
.loading-dots span {
  animation: dotPulse 1.4s infinite;
  font-size: 1.5rem;
}

.loading-dots span:nth-child(2) {
  animation-delay: 0.2s;
}

.loading-dots span:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes dotPulse {

  0%,
  80%,
  100% {
    opacity: 0;
  }

  40% {
    opacity: 1;
  }
}

/* ── Footer ── */
.card-footer {
  text-align: center;
  margin-top: 24px;
}

.footer-text {
  font-family: 'Inter', sans-serif;
  font-size: 0.75rem;
  color: #C4A3AE;
  margin: 0;
  letter-spacing: 1px;
}
</style>
