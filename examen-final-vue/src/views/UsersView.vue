<template>
  <div class="users-view">
    <!-- Alertas Flotantes (no mueven el contenido) -->
    <transition name="slide-down">
      <div v-if="alert.show" class="alert-container">
        <AlertMessage 
          :type="alert.type"
          :message="alert.message"
          :title="alert.title"
          :autoDismiss="false"
          @close="alert.show = false"
        />
      </div>
    </transition>

    <div class="container py-4">
      <!-- Header -->
      <div class="row mb-4">
        <div class="col-12 d-flex justify-content-between align-items-center">
          <h2>
            <i class="bi bi-people-fill me-2"></i>
            Gestión de Usuarios
          </h2>
          <button class="btn btn-primary" @click="openCreateModal">
            <i class="bi bi-plus-circle me-2"></i>
            Nuevo Usuario
          </button>
        </div>
      </div>

      <!-- Alertas -->
      <div class="row mb-3">
        <div class="col-12">
          <!-- Las alertas ahora están flotantes arriba -->
        </div>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="text-center py-5">
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">Cargando...</span>
        </div>
      </div>

      <!-- Tabla de Usuarios -->
      <div v-else class="row">
        <div class="col-12">
          <div class="card border-0 shadow-sm">
            <div class="card-body">
              <div class="table-responsive">
                <table class="table table-hover">
                  <thead class="table-light">
                    <tr>
                      <th>ID</th>
                      <th>Usuario</th>
                      <th>Nombre</th>
                      <th>Email</th>
                      <th class="text-center">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="user in users" :key="user.id">
                      <td>{{ user.id }}</td>
                      <td>
                        <i class="bi bi-person-circle me-2"></i>
                        {{ user.username }}
                      </td>
                      <td>{{ user.name }}</td>
                      <td>
                        <i class="bi bi-envelope me-1"></i>
                        {{ user.email }}
                      </td>
                      <td class="text-center">
                        <button 
                          class="btn btn-sm btn-warning me-2" 
                          @click="openEditModal(user)"
                          title="Editar"
                        >
                          <i class="bi bi-pencil-fill"></i>
                        </button>
                        <button 
                          class="btn btn-sm btn-danger" 
                          @click="openDeleteModal(user)"
                          title="Eliminar"
                        >
                          <i class="bi bi-trash-fill"></i>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div v-if="users.length === 0" class="text-center py-4 text-muted">
                  <i class="bi bi-inbox" style="font-size: 3rem;"></i>
                  <p class="mt-2">No hay usuarios registrados</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Crear/Editar Usuario -->
    <div class="modal fade" id="userModal" tabindex="-1" ref="userModalRef">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">
              <i :class="isEditing ? 'bi bi-pencil-fill' : 'bi bi-plus-circle'" class="me-2"></i>
              {{ isEditing ? 'Editar Usuario' : 'Nuevo Usuario' }}
            </h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <form @submit.prevent="saveUser">
            <div class="modal-body">
              <div class="mb-3">
                <label class="form-label">
                  <i class="bi bi-person me-1"></i>Usuario *
                </label>
                <input 
                  type="text" 
                  class="form-control" 
                  v-model="formData.username"
                  required
                  placeholder="Ingrese el usuario"
                />
              </div>
              <div class="mb-3">
                <label class="form-label">
                  <i class="bi bi-key me-1"></i>Contraseña *
                </label>
                <input 
                  type="password" 
                  class="form-control" 
                  v-model="formData.password"
                  required
                  placeholder="Ingrese la contraseña"
                />
              </div>
              <div class="mb-3">
                <label class="form-label">
                  <i class="bi bi-person-badge me-1"></i>Nombre Completo *
                </label>
                <input 
                  type="text" 
                  class="form-control" 
                  v-model="formData.name"
                  required
                  placeholder="Ingrese el nombre completo"
                />
              </div>
              <div class="mb-3">
                <label class="form-label">
                  <i class="bi bi-envelope me-1"></i>Email *
                </label>
                <input 
                  type="email" 
                  class="form-control" 
                  v-model="formData.email"
                  required
                  placeholder="Ingrese el email"
                />
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
                <i class="bi bi-x-circle me-1"></i>Cancelar
              </button>
              <button type="submit" class="btn btn-primary">
                <i class="bi bi-save me-1"></i>
                {{ isEditing ? 'Actualizar' : 'Guardar' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Modal Eliminar Usuario -->
    <div class="modal fade" id="deleteModal" tabindex="-1" ref="deleteModalRef">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header bg-danger text-white">
            <h5 class="modal-title">
              <i class="bi bi-exclamation-triangle-fill me-2"></i>
              Confirmar Eliminación
            </h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <p>¿Está seguro que desea eliminar este usuario?</p>
            <div class="alert alert-warning">
              <strong>Usuario:</strong> {{ selectedUser?.username }}<br>
              <strong>Nombre:</strong> {{ selectedUser?.name }}
            </div>
            <p class="text-danger mb-0">
              <i class="bi bi-exclamation-circle me-1"></i>
              Esta acción no se puede deshacer.
            </p>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
              <i class="bi bi-x-circle me-1"></i>Cancelar
            </button>
            <button type="button" class="btn btn-danger" @click="deleteUser">
              <i class="bi bi-trash-fill me-1"></i>Eliminar
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { Modal } from 'bootstrap'
import { userService } from '../services/api'
import AlertMessage from '../components/AlertMessage.vue'

export default {
  name: 'UsersView',
  components: {
    AlertMessage
  },
  setup() {
    const users = ref([])
    const loading = ref(true)
    const isEditing = ref(false)
    const selectedUser = ref(null)
    const userModalRef = ref(null)
    const deleteModalRef = ref(null)
    let userModal = null
    let deleteModal = null

    const formData = ref({
      username: '',
      password: '',
      name: '',
      email: ''
    })

    const alert = ref({
      show: false,
      type: 'success',
      title: '',
      message: ''
    })

    const showAlert = (type, title, message) => {
      // Primero ocultar cualquier alerta anterior
      alert.value.show = false
      
      // Pequeño delay para evitar parpadeos
      setTimeout(() => {
        alert.value = {
          show: true,
          type,
          title,
          message
        }
        
        // Auto-ocultar después de 4 segundos
        setTimeout(() => {
          alert.value.show = false
        }, 4000)
      }, 100)
    }

    const loadUsers = async () => {
      loading.value = true
      try {
        users.value = await userService.getAll()
      } catch (error) {
        showAlert('danger', 'Error', 'No se pudieron cargar los usuarios')
        console.error('Error cargando usuarios:', error)
      } finally {
        loading.value = false
      }
    }

    const openCreateModal = () => {
      isEditing.value = false
      formData.value = {
        username: '',
        password: '',
        name: '',
        email: ''
      }
      userModal.show()
    }

    const openEditModal = (user) => {
      isEditing.value = true
      selectedUser.value = user
      formData.value = {
        username: user.username,
        password: user.password,
        name: user.name,
        email: user.email
      }
      userModal.show()
    }

    const saveUser = async () => {
      try {
        if (isEditing.value) {
          await userService.update(selectedUser.value.id, formData.value)
          showAlert('success', 'Éxito', 'Usuario actualizado correctamente')
        } else {
          await userService.create(formData.value)
          showAlert('success', 'Éxito', 'Usuario creado correctamente')
        }
        userModal.hide()
        await loadUsers()
      } catch (error) {
        showAlert('danger', 'Error', 'No se pudo guardar el usuario')
        console.error('Error guardando usuario:', error)
      }
    }

    const openDeleteModal = (user) => {
      selectedUser.value = user
      deleteModal.show()
    }

    const deleteUser = async () => {
      try {
        await userService.delete(selectedUser.value.id)
        showAlert('success', 'Éxito', 'Usuario eliminado correctamente')
        deleteModal.hide()
        await loadUsers()
      } catch (error) {
        showAlert('danger', 'Error', 'No se pudo eliminar el usuario')
        console.error('Error eliminando usuario:', error)
      }
    }

    onMounted(async () => {
      userModal = new Modal(userModalRef.value)
      deleteModal = new Modal(deleteModalRef.value)
      await loadUsers()
    })

    return {
      users,
      loading,
      isEditing,
      selectedUser,
      formData,
      alert,
      userModalRef,
      deleteModalRef,
      openCreateModal,
      openEditModal,
      saveUser,
      openDeleteModal,
      deleteUser
    }
  }
}
</script>

<style scoped>
.users-view {
  min-height: calc(100vh - 56px);
  background-color: #f8f9fa;
  min-width: 1200px; /* Forzar ancho mínimo para desktop */
  position: relative; /* Para las alertas flotantes */
}

/* Alertas flotantes que NO mueven el contenido */
.alert-container {
  position: fixed;
  top: 70px; /* Debajo del navbar */
  left: 50%;
  transform: translateX(-50%);
  z-index: 9999;
  width: 90%;
  max-width: 600px;
  pointer-events: auto;
}

/* Animación suave para las alertas */
.slide-down-enter-active {
  animation: slideDown 0.3s ease-out;
}
.slide-down-leave-active {
  animation: slideUp 0.3s ease-in;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translate(-50%, -20px);
  }
  to {
    opacity: 1;
    transform: translate(-50%, 0);
  }
}

@keyframes slideUp {
  from {
    opacity: 1;
    transform: translate(-50%, 0);
  }
  to {
    opacity: 0;
    transform: translate(-50%, -20px);
  }
}

.container {
  max-width: 1400px;
}

.table th {
  font-weight: 600;
  text-transform: uppercase;
  font-size: 0.85rem;
  color: #6c757d;
  white-space: nowrap;
}

.table td {
  vertical-align: middle;
}

.btn-sm {
  padding: 0.25rem 0.5rem;
}

/* Asegurar que la tabla no se rompa */
.table-responsive {
  overflow-x: visible;
}
</style>