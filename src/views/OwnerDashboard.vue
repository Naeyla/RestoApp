<template>
  <ion-page>
    <ion-content class="owner-content" :fullscreen="true">
      <div class="owner-layout">
        <!-- Sidebar -->
        <aside class="sidebar">
          <div class="sidebar-brand">
            <div class="brand-icon">🏠</div>
            <h2 class="brand-name">Maison Shora</h2>
            <p class="brand-role">Owner Panel</p>
          </div>

          <nav class="sidebar-nav">
            <button class="nav-item" :class="{ active: activeTab === 'menu' }" @click="activeTab = 'menu'">
              <span class="nav-icon">🍽️</span>
              <span class="nav-text">Manajemen Menu</span>
            </button>
            <button class="nav-item" :class="{ active: activeTab === 'employee' }" @click="activeTab = 'employee'">
              <span class="nav-icon">👥</span>
              <span class="nav-text">Manajemen Karyawan</span>
            </button>
            <button class="nav-item" :class="{ active: activeTab === 'category' }" @click="activeTab = 'category'">
              <span class="nav-icon">📂</span>
              <span class="nav-text">Manajemen Kategori</span>
            </button>
          </nav>

          <div class="sidebar-footer">
            <div class="user-info" v-if="user">
              <span class="user-name">{{ user.name }}</span>
              <span class="user-role-badge">Owner</span>
            </div>
            <button class="logout-btn" @click="logout">
              <span>🚪</span> Logout
            </button>
          </div>
        </aside>

        <!-- Main Content -->
        <main class="main-content">
          <!-- Mobile Header -->
          <div class="mobile-header">
            <button class="menu-toggle" @click="sidebarOpen = !sidebarOpen">☰</button>
            <h2>Maison Shora</h2>
          </div>

          <!-- Mobile Sidebar Overlay -->
          <div class="sidebar-overlay" :class="{ open: sidebarOpen }" @click="sidebarOpen = false"></div>
          <aside class="sidebar mobile-sidebar" :class="{ open: sidebarOpen }">
            <div class="sidebar-brand">
              <div class="brand-icon">🏠</div>
              <h2 class="brand-name">Maison Shora</h2>
              <p class="brand-role">Owner Panel</p>
            </div>
            <nav class="sidebar-nav">
              <button class="nav-item" :class="{ active: activeTab === 'menu' }"
                @click="activeTab = 'menu'; sidebarOpen = false">
                <span class="nav-icon">🍽️</span><span class="nav-text">Manajemen Menu</span>
              </button>
              <button class="nav-item" :class="{ active: activeTab === 'employee' }"
                @click="activeTab = 'employee'; sidebarOpen = false">
                <span class="nav-icon">👥</span><span class="nav-text">Manajemen Karyawan</span>
              </button>
              <button class="nav-item" :class="{ active: activeTab === 'category' }"
                @click="activeTab = 'category'; sidebarOpen = false">
                <span class="nav-icon">📂</span><span class="nav-text">Manajemen Kategori</span>
              </button>
            </nav>
            <div class="sidebar-footer">
              <button class="logout-btn" @click="logout">
                <span>🚪</span> Logout
              </button>
            </div>
          </aside>

          <!-- Tab Content -->
          <div class="content-area">
            <!-- ═══════════ MENU MANAGEMENT ═══════════ -->
            <section v-if="activeTab === 'menu'" class="tab-section">
              <div class="section-header">
                <div>
                  <h1 class="section-title">Manajemen Menu</h1>
                  <p class="section-desc">Kelola daftar menu restoran</p>
                </div>
                <button class="add-btn" @click="openMenuModal()">+ Tambah Menu</button>
              </div>

              <div class="table-card">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Nama Menu</th>
                      <th>Harga</th>
                      <th>Kategori</th>
                      <th>Stok Hari Ini</th>
                      <th>Status</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="item in menus" :key="item.id">
                      <td>{{ item.id }}</td>

                      <td class="td-bold">
                        {{ item.nama_menu }}
                      </td>

                      <td>
                        Rp {{ Number(item.harga).toLocaleString('id-ID') }}
                      </td>

                      <td>
                        {{ item.kategori_menu?.nama_kategori || '-' }}
                      </td>

                      <td>
                        {{ item.stok_menu_harian?.stok ?? 0 }}
                      </td>

                      <td>
                        <span :class="item.aktif ? 'badge-active' : 'badge-inactive'">
                          {{ item.aktif ? 'Aktif' : 'Nonaktif' }}
                        </span>
                      </td>

                      <td class="td-actions">
                        <button class="action-btn edit-btn" @click="openMenuModal(item)">✏️</button>
                        <button class="action-btn delete-btn" @click="confirmDelete('menu', item.id)">🗑️</button>
                      </td>
                    </tr>

                    <tr v-if="menus.length === 0">
                      <td colspan="7" class="empty-row">Belum ada data menu</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <!-- ═══════════ EMPLOYEE MANAGEMENT ═══════════ -->
            <section v-if="activeTab === 'employee'" class="tab-section">
              <div class="section-header">
                <div>
                  <h1 class="section-title">Manajemen Karyawan</h1>
                  <p class="section-desc">Kelola data semua pengguna</p>
                </div>
                <button class="add-btn" @click="openUserModal()">+ Tambah User</button>
              </div>

              <div class="table-card">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>User ID</th>
                      <th>Nama</th>
                      <th>Email</th>
                      <th>Password</th>
                      <th>Jabatan/Role</th>
                      <th>Status</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="emp in users" :key="emp.id">
                      <td>{{ emp.id }}</td>
                      <td>{{ emp.id }}</td>
                      <td class="td-bold">{{ emp.nama || emp.name }}</td>
                      <td>{{ emp.email }}</td>
                      <td class="td-password">••••••••</td>
                      <td>
                        <span class="role-badge" :class="'role-' + (emp.role || emp.jabatan)">
                          {{ emp.role || emp.jabatan }}
                        </span>
                      </td>
                      <td>
                        <span class="status-badge" :class="emp.aktif ? 'status-active' : 'status-inactive'">
                          {{ emp.aktif ? 'aktif' : 'nonaktif' }}
                        </span>
                      </td>
                      <td class="td-actions">
                        <button class="action-btn edit-btn" @click="openUserModal(emp)">✏️</button>
                        <button class="action-btn delete-btn" @click="confirmDelete('user', emp.id)">🗑️</button>
                      </td>
                    </tr>
                    <tr v-if="users.length === 0">
                      <td colspan="8" class="empty-row">Belum ada data karyawan</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <!-- ═══════════ CATEGORY MANAGEMENT ═══════════ -->
            <section v-if="activeTab === 'category'" class="tab-section">
              <div class="section-header">
                <div>
                  <h1 class="section-title">Manajemen Kategori</h1>
                  <p class="section-desc">Kelola kategori menu</p>
                </div>
                <button class="add-btn" @click="openCategoryModal()">+ Tambah Kategori</button>
              </div>

              <div class="table-card">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Nama Kategori</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="cat in categories" :key="cat.id">
                      <td>{{ cat.id }}</td>
                      <td class="td-bold">{{ cat.nama_kategori }}</td>
                      <td class="td-actions">
                        <button class="action-btn edit-btn" @click="openCategoryModal(cat)">✏️</button>
                        <button class="action-btn delete-btn" @click="confirmDelete('category', cat.id)">🗑️</button>
                      </td>
                    </tr>
                    <tr v-if="categories.length === 0">
                      <td colspan="3" class="empty-row">Belum ada data kategori</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </main>
      </div>

      <!-- ═══════════ MODALS ═══════════ -->

      <!-- Menu Modal -->
      <div class="modal-overlay" v-if="showMenuModal" @click.self="showMenuModal = false">
        <div class="modal-card">
          <div class="modal-header">
            <h3>{{ editingMenu ? 'Edit Menu' : 'Tambah Menu' }}</h3>
            <button class="modal-close" @click="showMenuModal = false">✕</button>
          </div>

          <div class="modal-body">

            <!-- Nama Menu -->
            <div class="form-group">
              <label>Nama Menu</label>
              <input v-model="menuForm.nama_menu" type="text" placeholder="Nama menu" />
            </div>

            <!-- Harga -->
            <div class="form-group">
              <label>Harga</label>
              <input v-model="menuForm.harga" type="number" placeholder="Harga" />
            </div>

            <!-- Kategori Dropdown -->
            <div class="form-group">
              <label>Kategori</label>
              <select v-model="menuForm.kategori_id">
                <option disabled value="">Pilih Kategori</option>
                <option v-for="kat in categories" :key="kat.id" :value="kat.id">
                  {{ kat.nama_kategori }}
                </option>
              </select>
            </div>

            <!-- Stok -->
            <div class="form-group">
              <label>Stok Hari Ini</label>
              <input v-model="menuForm.stok" type="number" placeholder="Jumlah stok" />
            </div>

            <!-- Status Aktif -->
            <div class="form-group">
              <label>Status</label>
              <select v-model="menuForm.aktif">
                <option :value="1">Aktif</option>
                <option :value="0">Nonaktif</option>
              </select>
            </div>

          </div>

          <div class="modal-footer">
            <button class="btn-cancel" @click="showMenuModal = false">Batal</button>
            <button class="btn-save" @click="saveMenu">Simpan</button>
          </div>
        </div>
      </div>

      <!-- User Modal -->
      <div class="modal-overlay" v-if="showUserModal" @click.self="showUserModal = false">
        <div class="modal-card">
          <div class="modal-header">
            <h3>{{ editingUser ? 'Edit User' : 'Tambah User' }}</h3>
            <button class="modal-close" @click="showUserModal = false">✕</button>
          </div>
          <div class="modal-body">
            <div class="form-group">
              <label>Nama</label>
              <input v-model="userForm.name" type="text" placeholder="Nama lengkap" />
            </div>
            <div class="form-group">
              <label>Email</label>
              <input v-model="userForm.email" type="email" placeholder="Email" />
            </div>
            <div class="form-group">
              <label>Password</label>
              <input v-model="userForm.password" type="password" placeholder="Password" />
            </div>
            <div class="form-group">
              <label>Jabatan / Role</label>
              <select v-model="userForm.role">
                <option value="">Pilih role</option>
                <option value="owner">Owner</option>
                <option value="kasir">Kasir</option>
                <option value="chef">Chef</option>
              </select>
            </div>
            <div class="form-group">
              <label>Status</label>
              <select v-model="userForm.aktif">
                <option :value="1">Aktif</option>
                <option :value="0">Nonaktif</option>
              </select>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn-cancel" @click="showUserModal = false">Batal</button>
            <button class="btn-save" @click="saveUser">Simpan</button>
          </div>
        </div>
      </div>

      <!-- Category Modal -->
      <div class="modal-overlay" v-if="showCategoryModal" @click.self="showCategoryModal = false">
        <div class="modal-card">
          <div class="modal-header">
            <h3>{{ editingCategory ? 'Edit Kategori' : 'Tambah Kategori' }}</h3>
            <button class="modal-close" @click="showCategoryModal = false">✕</button>
          </div>
          <div class="modal-body">
            <div class="form-group">
              <label>Nama Kategori</label>
              <input v-model="categoryForm.nama_kategori" type="text" placeholder="Nama kategori" />
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn-cancel" @click="showCategoryModal = false">Batal</button>
            <button class="btn-save" @click="saveCategory">Simpan</button>
          </div>
        </div>
      </div>

      <!-- Delete Confirmation Modal -->
      <div class="modal-overlay" v-if="showDeleteModal" @click.self="showDeleteModal = false">
        <div class="modal-card modal-small">
          <div class="modal-header">
            <h3>Konfirmasi Hapus</h3>
            <button class="modal-close" @click="showDeleteModal = false">✕</button>
          </div>
          <div class="modal-body">
            <p class="delete-warning">⚠️ Apakah Anda yakin ingin menghapus data ini? Tindakan ini tidak dapat
              dibatalkan.</p>
          </div>
          <div class="modal-footer">
            <button class="btn-cancel" @click="showDeleteModal = false">Batal</button>
            <button class="btn-delete" @click="executeDelete">Hapus</button>
          </div>
        </div>
      </div>

    </ion-content>
  </ion-page>
</template>

<script setup>
import { IonPage, IonContent } from '@ionic/vue'
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import {
  getMenus, createMenu, updateMenu, deleteMenu,
  getUsers, createUser, updateUser, deleteUser,
  getCategories, createCategory, updateCategory, deleteCategory
} from '@/services/ownerService'

const router = useRouter()
const user = ref(null)
const activeTab = ref('menu')
const sidebarOpen = ref(false)

// Data
const menus = ref([])
const users = ref([])
const categories = ref([])

// Modal states
const showMenuModal = ref(false)
const showUserModal = ref(false)
const showCategoryModal = ref(false)
const showDeleteModal = ref(false)

// Editing flags
const editingMenu = ref(null)
const editingUser = ref(null)
const editingCategory = ref(null)

// Delete tracking
const deleteType = ref('')
const deleteId = ref(null)

// Forms
const menuForm = ref({
  nama_menu: '',
  harga: '',
  kategori_id: '',
  stok: '',
  aktif: 1
})
const userForm = ref({ name: '', email: '', password: '', role: '', aktif: 1 })
const categoryForm = ref({ nama_kategori: '' })


onMounted(() => {
  const storedUser = localStorage.getItem('user')
  if (!storedUser) {
    router.push('/login')
    return
  }
  const parsed = JSON.parse(storedUser)
  if (parsed.role !== 'owner') {
    router.push('/home')
    return
  }
  user.value = parsed
  loadAllData()
})

const loadAllData = async () => {
  try {
    const menuRes = await getMenus()
    menus.value = menuRes
  } catch (err) {
    console.error("MENU ERROR STATUS:", err.response?.status)
    console.error("MENU ERROR DATA:", err.response?.data)
  }

  try {
    const userRes = await getUsers()
    users.value = userRes
  } catch (err) {
    console.error("User error:", err)
  }

  try {
    const catRes = await getCategories()
    categories.value = catRes
    console.log("CATEGORIES LOADED:", categories.value)
  } catch (err) {
    console.error("Category error:", err)
  }
}

// ── Menu CRUD ──
const openMenuModal = (item = null) => {
  if (item) {
    editingMenu.value = item
    menuForm.value = {
      nama_menu: item.nama_menu,
      harga: item.harga,
      kategori_id: item.kategori_id,
      stok: item.stok_menu_harian?.stok || 0,
      aktif: item.aktif
    }
  } else {
    editingMenu.value = null
    menuForm.value = {
      nama_menu: '',
      harga: '',
      kategori_id: '',
      stok: '',
      aktif: 1
    }
  }

  showMenuModal.value = true
}

const saveMenu = async () => {
  try {
    if (editingMenu.value) {
      await updateMenu(editingMenu.value.id, menuForm.value)
    } else {
      await createMenu(menuForm.value)
    }
    showMenuModal.value = false
    await loadAllData()
  } catch (err) {
    console.error('Error saving menu:', err)
    alert('Gagal menyimpan menu')
  }
}

// ── User CRUD ──
const openUserModal = (user = null) => {
  if (user) {
    editingUser.value = user

    userForm.value = {
      name: user.name,
      email: user.email,
      password: '',
      role: user.role,
      aktif: user.aktif
    }
  } else {
    editingUser.value = null

    userForm.value = {
      name: '',
      email: '',
      password: '',
      role: '',
      aktif: 1
    }
  }

  showUserModal.value = true
}

const saveUser = async () => {
  try {

    const payload = {
      name: userForm.value.name,
      email: userForm.value.email,
      password: userForm.value.password,
      role: userForm.value.role,
      aktif: userForm.value.aktif
    }

    if (editingUser.value) {
      await updateUser(editingUser.value.id, payload)
    } else {
      await createUser(payload)
    }

    showUserModal.value = false
    await loadAllData()

  } catch (err) {
    console.error("FULL ERROR:", err)
    console.error("STATUS:", err.response?.status)
    console.error("DATA:", err.response?.data)
    alert("Error: " + JSON.stringify(err.response?.data))
  }
}

// ── Category CRUD ──
const openCategoryModal = (item = null) => {
  if (item) {
    editingCategory.value = item
    categoryForm.value = { nama_kategori: item.nama_kategori || '' }
  } else {
    editingCategory.value = null
    categoryForm.value = { nama_kategori: '' }
  }
  showCategoryModal.value = true
}

const saveCategory = async () => {
  try {
    if (editingCategory.value) {
      await updateCategory(editingCategory.value.id, categoryForm.value)
    } else {
      await createCategory(categoryForm.value)
    }
    showCategoryModal.value = false
    await loadAllData()
  } catch (err) {
  console.error("FULL ERROR:", err)
  console.error("STATUS:", err.response?.status)
  console.error("DATA:", err.response?.data)
  alert("Error: " + JSON.stringify(err.response?.data))
}
}

// ── Delete ──
const confirmDelete = (type, id) => {
  deleteType.value = type
  deleteId.value = id
  showDeleteModal.value = true
}

const executeDelete = async () => {
  try {
    if (deleteType.value === 'menu') await deleteMenu(deleteId.value)
    else if (deleteType.value === 'user') await deleteUser(deleteId.value)
    else if (deleteType.value === 'category') await deleteCategory(deleteId.value)
    showDeleteModal.value = false
    await loadAllData()
  } catch (err) {
    console.error('Error deleting:', err)
    alert('Gagal menghapus data')
  }
}

// ── Logout ──
const logout = () => {
  localStorage.clear()
  router.push('/login')
}
</script>

<style scoped>
/* ── Variables ── */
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

* {
  box-sizing: border-box;
}

.owner-content {
  --background: #FFF0F5;
}

/* ── Layout ── */
.owner-layout {
  display: flex;
  min-height: 100vh;
  font-family: 'Inter', sans-serif;
}

/* ── Sidebar ── */
.sidebar {
  width: 260px;
  background: linear-gradient(180deg, #5C3D4A 0%, #7A4F5E 100%);
  color: white;
  display: flex;
  flex-direction: column;
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  z-index: 100;
}

.mobile-sidebar {
  display: none;
}

.sidebar-brand {
  padding: 28px 20px 20px;
  text-align: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.sidebar-brand .brand-icon {
  font-size: 2rem;
  margin-bottom: 4px;
}

.brand-name {
  font-family: 'Playfair Display', serif;
  font-size: 1.3rem;
  font-weight: 700;
  margin: 0;
  letter-spacing: 1px;
}

.brand-role {
  font-size: 0.7rem;
  opacity: 0.6;
  margin: 4px 0 0;
  text-transform: uppercase;
  letter-spacing: 3px;
}

.sidebar-nav {
  flex: 1;
  padding: 16px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border: none;
  border-radius: 10px;
  background: transparent;
  color: rgba(255, 255, 255, 0.7);
  cursor: pointer;
  transition: all 0.25s ease;
  font-family: 'Inter', sans-serif;
  font-size: 0.85rem;
  text-align: left;
  width: 100%;
}

.nav-item:hover {
  background: rgba(255, 255, 255, 0.1);
  color: white;
}

.nav-item.active {
  background: rgba(248, 200, 220, 0.2);
  color: #F8C8DC;
  font-weight: 500;
}

.nav-icon {
  font-size: 1.1rem;
}

.sidebar-footer {
  padding: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.user-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.user-name {
  font-size: 0.85rem;
  font-weight: 500;
}

.user-role-badge {
  font-size: 0.65rem;
  padding: 3px 8px;
  border-radius: 20px;
  background: rgba(248, 200, 220, 0.2);
  color: #F8C8DC;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.logout-btn {
  width: 100%;
  padding: 10px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  background: transparent;
  color: rgba(255, 255, 255, 0.7);
  cursor: pointer;
  font-family: 'Inter', sans-serif;
  font-size: 0.8rem;
  transition: all 0.25s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.logout-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  color: white;
  border-color: rgba(255, 255, 255, 0.3);
}

/* ── Main Content ── */
.main-content {
  flex: 1;
  margin-left: 260px;
  min-height: 100vh;
}

.mobile-header {
  display: none;
}

.content-area {
  padding: 32px;
}

/* ── Section Header ── */
.section-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 16px;
}

.section-title {
  font-family: 'Playfair Display', serif;
  font-size: 1.6rem;
  font-weight: 700;
  color: #5C3D4A;
  margin: 0;
}

.section-desc {
  font-size: 0.85rem;
  color: #9B7A87;
  margin: 4px 0 0;
}

.add-btn {
  padding: 10px 20px;
  border: none;
  border-radius: 10px;
  background: linear-gradient(135deg, #D4637A, #C9A96E);
  color: white;
  font-family: 'Inter', sans-serif;
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;
}

.add-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(212, 99, 122, 0.3);
}

/* ── Table ── */
.table-card {
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  border: 1px solid rgba(248, 200, 220, 0.3);
  overflow-x: auto;
  box-shadow: 0 4px 24px rgba(92, 61, 74, 0.06);
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.85rem;
}

.data-table thead {
  background: linear-gradient(135deg, #5C3D4A, #7A4F5E);
}

.data-table th {
  padding: 14px 16px;
  text-align: left;
  color: white;
  font-weight: 500;
  font-size: 0.8rem;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  white-space: nowrap;
}

.data-table th:first-child {
  border-radius: 16px 0 0 0;
}

.data-table th:last-child {
  border-radius: 0 16px 0 0;
}

.data-table td {
  padding: 14px 16px;
  color: #5C3D4A;
  border-bottom: 1px solid rgba(248, 200, 220, 0.2);
  vertical-align: middle;
}

.data-table tbody tr {
  transition: background 0.2s ease;
}

.data-table tbody tr:hover {
  background: rgba(248, 200, 220, 0.1);
}

.td-bold {
  font-weight: 600;
}

.td-desc {
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.td-password {
  color: #9B7A87;
  letter-spacing: 2px;
}

.td-actions {
  display: flex;
  gap: 8px;
  align-items: center;
}

.empty-row {
  text-align: center;
  color: #9B7A87;
  font-style: italic;
  padding: 40px 16px !important;
}

/* ── Badges ── */
.category-badge {
  padding: 4px 10px;
  border-radius: 20px;
  background: rgba(201, 169, 110, 0.15);
  color: #C9A96E;
  font-size: 0.75rem;
  font-weight: 500;
}

.role-badge {
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: capitalize;
}

.role-owner {
  background: rgba(212, 99, 122, 0.15);
  color: #D4637A;
}

.role-kasir {
  background: rgba(100, 149, 237, 0.15);
  color: #4A7BD4;
}

.role-pelayan {
  background: rgba(201, 169, 110, 0.15);
  color: #C9A96E;
}

.role-chef {
  background: rgba(110, 180, 130, 0.15);
  color: #5EAA6E;
}

.status-badge {
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 500;
}

.status-active {
  background: rgba(110, 180, 130, 0.15);
  color: #5EAA6E;
}

.status-inactive {
  background: rgba(180, 130, 110, 0.15);
  color: #AA6E5E;
}

/* ── Action Buttons ── */
.action-btn {
  width: 34px;
  height: 34px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
  transition: all 0.25s ease;
}

.edit-btn {
  background: rgba(201, 169, 110, 0.15);
}

.edit-btn:hover {
  background: rgba(201, 169, 110, 0.3);
  transform: translateY(-1px);
}

.delete-btn {
  background: rgba(212, 99, 122, 0.1);
}

.delete-btn:hover {
  background: rgba(212, 99, 122, 0.25);
  transform: translateY(-1px);
}

/* ── Modal ── */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(92, 61, 74, 0.5);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
  padding: 20px;
  animation: fadeIn 0.2s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

.modal-card {
  background: white;
  border-radius: 20px;
  width: 100%;
  max-width: 480px;
  box-shadow: 0 20px 60px rgba(92, 61, 74, 0.2);
  animation: slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  overflow: hidden;
}

.modal-small {
  max-width: 400px;
}

@keyframes slideUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }

  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid rgba(248, 200, 220, 0.3);
}

.modal-header h3 {
  font-family: 'Playfair Display', serif;
  font-size: 1.2rem;
  color: #5C3D4A;
  margin: 0;
}

.modal-close {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 8px;
  background: rgba(248, 200, 220, 0.2);
  color: #5C3D4A;
  cursor: pointer;
  font-size: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.modal-close:hover {
  background: rgba(212, 99, 122, 0.2);
}

.modal-body {
  padding: 24px;
}

.form-group {
  margin-bottom: 16px;
}

.form-group:last-child {
  margin-bottom: 0;
}

.form-group label {
  display: block;
  font-size: 0.8rem;
  font-weight: 500;
  color: #9B7A87;
  margin-bottom: 6px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 12px 14px;
  border: 1.5px solid rgba(212, 99, 122, 0.15);
  border-radius: 10px;
  background: rgba(255, 240, 245, 0.5);
  font-family: 'Inter', sans-serif;
  font-size: 0.9rem;
  color: #5C3D4A;
  outline: none;
  transition: all 0.3s ease;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  border-color: #D4637A;
  background: rgba(255, 240, 245, 0.9);
  box-shadow: 0 0 0 3px rgba(212, 99, 122, 0.1);
}

.form-group textarea {
  resize: vertical;
}

.form-group select {
  cursor: pointer;
}

.delete-warning {
  text-align: center;
  color: #5C3D4A;
  font-size: 0.9rem;
  margin: 0;
  line-height: 1.6;
}

.modal-footer {
  display: flex;
  gap: 12px;
  padding: 16px 24px 20px;
  justify-content: flex-end;
}

.btn-cancel,
.btn-save,
.btn-delete {
  padding: 10px 20px;
  border: none;
  border-radius: 10px;
  font-family: 'Inter', sans-serif;
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.25s ease;
}

.btn-cancel {
  background: rgba(248, 200, 220, 0.2);
  color: #5C3D4A;
}

.btn-cancel:hover {
  background: rgba(248, 200, 220, 0.4);
}

.btn-save {
  background: linear-gradient(135deg, #D4637A, #C9A96E);
  color: white;
}

.btn-save:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 15px rgba(212, 99, 122, 0.3);
}

.btn-delete {
  background: #D4637A;
  color: white;
}

.btn-delete:hover {
  background: #C94C60;
  transform: translateY(-1px);
  box-shadow: 0 4px 15px rgba(212, 99, 122, 0.3);
}

/* ── Responsive ── */
@media (max-width: 768px) {
  .sidebar:not(.mobile-sidebar) {
    display: none;
  }

  .mobile-sidebar {
    display: flex;
    position: fixed;
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }

  .mobile-sidebar.open {
    transform: translateX(0);
  }

  .sidebar-overlay {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.4);
    z-index: 90;
  }

  .sidebar-overlay.open {
    display: block;
  }

  .main-content {
    margin-left: 0;
  }

  .mobile-header {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px 20px;
    background: white;
    border-bottom: 1px solid rgba(248, 200, 220, 0.3);
    position: sticky;
    top: 0;
    z-index: 50;
  }

  .mobile-header h2 {
    font-family: 'Playfair Display', serif;
    font-size: 1.1rem;
    color: #5C3D4A;
    margin: 0;
  }

  .menu-toggle {
    border: none;
    background: rgba(248, 200, 220, 0.3);
    border-radius: 8px;
    width: 36px;
    height: 36px;
    font-size: 1.2rem;
    cursor: pointer;
    color: #5C3D4A;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .content-area {
    padding: 20px 16px;
  }

  .section-title {
    font-size: 1.3rem;
  }

  .section-header {
    flex-direction: column;
    gap: 12px;
  }

  .add-btn {
    width: 100%;
    text-align: center;
  }

  .data-table {
    font-size: 0.78rem;
  }

  .data-table th,
  .data-table td {
    padding: 10px 12px;
  }
}
</style>
