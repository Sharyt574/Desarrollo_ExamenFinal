<template>
  <div class="home-view">
    <div class="container py-5">
      <div class="row mb-4">
        <div class="col-12">
          <h1 class="display-4">
            <i class="bi bi-speedometer2 me-3"></i>SharStore
          </h1>
          <p class="lead text-muted">Bienvenido, {{ currentUser?.name || 'Usuario' }}</p>
        </div>
      </div>

      <div class="row g-4">
        <!-- Card Usuarios -->
        <div class="col-md-6">
          <div class="card border-0 shadow-sm h-100 card-hover">
            <div class="card-body p-4">
              <div class="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <h5 class="card-title">
                    <i class="bi bi-people-fill text-primary me-2"></i>
                    Usuarios
                  </h5>
                  <p class="card-text text-muted">Gestiona los usuarios del sistema</p>
                </div>
                <div class="stat-icon bg-primary">
                  <i class="bi bi-people-fill"></i>
                </div>
              </div>
              <router-link to="/users" class="btn btn-primary">
                Ver Usuarios
                <i class="bi bi-arrow-right ms-2"></i>
              </router-link>
            </div>
          </div>
        </div>

        <!-- Card Productos -->
        <div class="col-md-6">
          <div class="card border-0 shadow-sm h-100 card-hover">
            <div class="card-body p-4">
              <div class="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <h5 class="card-title">
                    <i class="bi bi-box-seam text-success me-2"></i>
                    Productos
                  </h5>
                  <p class="card-text text-muted">Administra el catálogo de productos</p>
                </div>
                <div class="stat-icon bg-success">
                  <i class="bi bi-box-seam"></i>
                </div>
              </div>
              <router-link to="/products" class="btn btn-success">
                Ver Productos
                <i class="bi bi-arrow-right ms-2"></i>
              </router-link>
            </div>
          </div>
        </div>
      </div>

    
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { authService } from '../services/api'

export default {
  name: 'HomeView',
  setup() {
    const currentUser = ref(null)

    onMounted(() => {
      currentUser.value = authService.getCurrentUser()
    })

    return {
      currentUser
    }
  }
}
</script>

<style scoped>
.home-view {
  min-height: calc(100vh - 56px);
  background-color: #f8f9fa;
  min-width: 1200px; /* Forzar ancho mínimo para desktop */
}

.container {
  max-width: 1400px;
}

.card-hover {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.card-hover:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1) !important;
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: white;
}
</style>