<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
    <div class="container-fluid">
      <router-link class="navbar-brand" to="/">
        <i class="bi bi-house-door-fill me-2"></i>
        Mi Tienda
      </router-link>
      
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
        <span class="navbar-toggler-icon"></span>
      </button>
      
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav me-auto">
         
          <li class="nav-item">
            <router-link class="nav-link" to="/users">
              <i class="bi bi-people-fill me-1"></i>
              Usuarios
            </router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/products">
              <i class="bi bi-box-seam me-1"></i>
              Productos
            </router-link>
          </li>
        </ul>
        
        <div class="d-flex align-items-center text-white">
          <i class="bi bi-person-circle me-2"></i>
          <span class="me-3">{{ currentUser?.name || 'Usuario' }}</span>
          <button class="btn btn-outline-light btn-sm" @click="handleLogout">
            <i class="bi bi-box-arrow-right me-1"></i>
            Cerrar Sesión
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { authService } from '../services/api'

export default {
  name: 'NavBar',
  setup() {
    const router = useRouter()
    const currentUser = ref(null)

    onMounted(() => {
      currentUser.value = authService.getCurrentUser()
    })

    const handleLogout = () => {
      authService.logout()
      router.push('/login')
    }

    return {
      currentUser,
      handleLogout
    }
  }
}
</script>

<style scoped>
.nav-link.router-link-active {
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 5px;
}
</style>