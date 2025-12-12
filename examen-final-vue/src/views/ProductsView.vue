<template>
  <div class="products-view">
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
            <i class="bi bi-box-seam me-2"></i>
            Gestión de Productos
          </h2>
          <button class="btn btn-success" @click="openCreateModal">
            <i class="bi bi-plus-circle me-2"></i>
            Nuevo Producto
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
        <div class="spinner-border text-success" role="status">
          <span class="visually-hidden">Cargando...</span>
        </div>
      </div>

      <!-- Tabla de Productos -->
      <div v-else class="row">
        <div class="col-12">
          <div class="card border-0 shadow-sm">
            <div class="card-body">
              <div class="table-responsive">
                <table class="table table-hover">
                  <thead class="table-light">
                    <tr>
                      <th>Imagen</th>
                      <th>ID</th>
                      <th>Nombre</th>
                      <th>Descripción</th>
                      <th>Precio</th>
                      <th>Stock</th>
                      <th>Categoría</th>
                      <th class="text-center">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="product in products" :key="product.id">
                      <td>
                        <img 
                          :src="product.image || 'https://via.placeholder.com/80x60?text=Sin+Imagen'" 
                          :alt="product.name"
                          class="product-image"
                          @error="handleImageError"
                        />
                      </td>
                      <td>{{ product.id }}</td>
                      <td>
                        <i class="bi bi-box me-2"></i>
                        <strong>{{ product.name }}</strong>
                      </td>
                      <td>{{ product.description }}</td>
                      <td>
                        <span class="badge bg-success">
                          ${{ formatPrice(product.price) }}
                        </span>
                      </td>
                      <td>
                        <span :class="getStockClass(product.stock)">
                          {{ product.stock }} unidades
                        </span>
                      </td>
                      <td>
                        <span class="badge bg-info">
                          {{ product.category }}
                        </span>
                      </td>
                      <td class="text-center">
                        <button 
                          class="btn btn-sm btn-warning me-2" 
                          @click="openEditModal(product)"
                          title="Editar"
                        >
                          <i class="bi bi-pencil-fill"></i>
                        </button>
                        <button 
                          class="btn btn-sm btn-danger" 
                          @click="openDeleteModal(product)"
                          title="Eliminar"
                        >
                          <i class="bi bi-trash-fill"></i>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div v-if="products.length === 0" class="text-center py-4 text-muted">
                  <i class="bi bi-inbox" style="font-size: 3rem;"></i>
                  <p class="mt-2">No hay productos registrados</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Crear/Editar Producto -->
    <div class="modal fade" id="productModal" tabindex="-1" ref="productModalRef">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">
              <i :class="isEditing ? 'bi bi-pencil-fill' : 'bi bi-plus-circle'" class="me-2"></i>
              {{ isEditing ? 'Editar Producto' : 'Nuevo Producto' }}
            </h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <form @submit.prevent="saveProduct">
            <div class="modal-body">
              <!-- Fila 1: Nombre y Categoría -->
              <div class="row">
                <div class="col-md-6 mb-3">
                  <label class="form-label">
                    <i class="bi bi-box me-1"></i>Nombre del Producto *
                  </label>
                  <input 
                    type="text" 
                    class="form-control" 
                    v-model="formData.name"
                    required
                    placeholder="Ej: Laptop HP"
                  />
                </div>
                <div class="col-md-6 mb-3">
                  <label class="form-label">
                    <i class="bi bi-tag me-1"></i>Categoría *
                  </label>
                  <select class="form-select" v-model="formData.category" required>
                    <option value="">Seleccione una categoría</option>
                    <option value="Electrónica">Electrónica</option>
                    
                  </select>
                </div>
              </div>

              <!-- Campo de Imagen -->
              <div class="mb-3">
                <label class="form-label">
                  <i class="bi bi-image me-1"></i>URL de la Imagen (Opcional)
                </label>
                <input 
                  type="text" 
                  class="form-control" 
                  v-model="formData.image"
                  placeholder="https://images.unsplash.com/photo-ejemplo?w=400"
                />
                <small class="text-muted d-block mb-2">
                  💡 Deja vacío si no tienes imagen o usa estas URLs de ejemplo:
                </small>
                <div class="btn-group-vertical w-100 mb-2" role="group">
                  <button type="button" class="btn btn-sm btn-outline-secondary text-start" 
                    @click="formData.image = 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400'">
                    📱 Laptop HP
                  </button>
                  <button type="button" class="btn btn-sm btn-outline-secondary text-start" 
                    @click="formData.image = 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400'">
                    🖱️ Mouse
                  </button>
                  <button type="button" class="btn btn-sm btn-outline-secondary text-start" 
                    @click="formData.image = 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400'">
                    ⌨️ Teclado
                  </button>
                  
          
                </div>
                
                <!-- Vista previa de la imagen -->
                <div v-if="formData.image" class="mt-2 text-center">
                  <p class="mb-1 small text-muted">Vista previa:</p>
                  <img 
                    :src="formData.image" 
                    alt="Preview" 
                    class="preview-image"
                    @error="handlePreviewError"
                  />
                </div>
              </div>

              <!-- Descripción -->
              <div class="mb-3">
                <label class="form-label">
                  <i class="bi bi-card-text me-1"></i>Descripción *
                </label>
                <textarea 
                  class="form-control" 
                  v-model="formData.description"
                  required
                  rows="3"
                  placeholder="Describa el producto..."
                ></textarea>
              </div>

              <!-- Fila 2: Precio y Stock -->
              <div class="row">
                <div class="col-md-6 mb-3">
                  <label class="form-label">
                    <i class="bi bi-currency-dollar me-1"></i>Precio *
                  </label>
                  <input 
                    type="number" 
                    class="form-control" 
                    v-model.number="formData.price"
                    required
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                  />
                </div>
                <div class="col-md-6 mb-3">
                  <label class="form-label">
                    <i class="bi bi-boxes me-1"></i>Stock *
                  </label>
                  <input 
                    type="number" 
                    class="form-control" 
                    v-model.number="formData.stock"
                    required
                    min="0"
                    placeholder="0"
                  />
                </div>
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
                <i class="bi bi-x-circle me-1"></i>Cancelar
              </button>
              <button type="submit" class="btn btn-success">
                <i class="bi bi-save me-1"></i>
                {{ isEditing ? 'Actualizar' : 'Guardar' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Modal Eliminar Producto -->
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
            <p>¿Está seguro que desea eliminar este producto?</p>
            <div class="alert alert-warning">
              <strong>Producto:</strong> {{ selectedProduct?.name }}<br>
              <strong>Categoría:</strong> {{ selectedProduct?.category }}<br>
              <strong>Precio:</strong> ${{ formatPrice(selectedProduct?.price) }}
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
            <button type="button" class="btn btn-danger" @click="deleteProduct">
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
import { productService } from '../services/api'
import AlertMessage from '../components/AlertMessage.vue'

export default {
  name: 'ProductsView',
  components: {
    AlertMessage
  },
  setup() {
    const products = ref([])
    const loading = ref(true)
    const isEditing = ref(false)
    const selectedProduct = ref(null)
    const productModalRef = ref(null)
    const deleteModalRef = ref(null)
    let productModal = null
    let deleteModal = null

    const formData = ref({
      name: '',
      description: '',
      price: 0,
      stock: 0,
      category: '',
      image: ''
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

    const formatPrice = (price) => {
      return new Intl.NumberFormat('es-CO', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      }).format(price || 0)
    }

    const getStockClass = (stock) => {
      if (stock === 0) return 'badge bg-danger'
      if (stock < 10) return 'badge bg-warning'
      return 'badge bg-success'
    }

    const handleImageError = (event) => {
      event.target.src = 'https://via.placeholder.com/80x60?text=Sin+Imagen'
    }

    const handlePreviewError = (event) => {
      event.target.src = 'https://via.placeholder.com/200x150?text=Error+al+cargar'
    }

    const loadProducts = async () => {
      loading.value = true
      try {
        products.value = await productService.getAll()
      } catch (error) {
        showAlert('danger', 'Error', 'No se pudieron cargar los productos')
        console.error('Error cargando productos:', error)
      } finally {
        loading.value = false
      }
    }

    const openCreateModal = () => {
      isEditing.value = false
      formData.value = {
        name: '',
        description: '',
        price: 0,
        stock: 0,
        category: '',
        image: ''
      }
      productModal.show()
    }

    const openEditModal = (product) => {
      isEditing.value = true
      selectedProduct.value = product
      formData.value = {
        name: product.name,
        description: product.description,
        price: product.price,
        stock: product.stock,
        category: product.category,
        image: product.image || ''
      }
      productModal.show()
    }

    const saveProduct = async () => {
      try {
        if (isEditing.value) {
          await productService.update(selectedProduct.value.id, formData.value)
          showAlert('success', 'Éxito', 'Producto actualizado correctamente')
        } else {
          await productService.create(formData.value)
          showAlert('success', 'Éxito', 'Producto creado correctamente')
        }
        productModal.hide()
        await loadProducts()
      } catch (error) {
        showAlert('danger', 'Error', 'No se pudo guardar el producto')
        console.error('Error guardando producto:', error)
      }
    }

    const openDeleteModal = (product) => {
      selectedProduct.value = product
      deleteModal.show()
    }

    const deleteProduct = async () => {
      try {
        await productService.delete(selectedProduct.value.id)
        showAlert('success', 'Éxito', 'Producto eliminado correctamente')
        deleteModal.hide()
        await loadProducts()
      } catch (error) {
        showAlert('danger', 'Error', 'No se pudo eliminar el producto')
        console.error('Error eliminando producto:', error)
      }
    }

    onMounted(async () => {
      productModal = new Modal(productModalRef.value)
      deleteModal = new Modal(deleteModalRef.value)
      await loadProducts()
    })

    return {
      products,
      loading,
      isEditing,
      selectedProduct,
      formData,
      alert,
      productModalRef,
      deleteModalRef,
      formatPrice,
      getStockClass,
      handleImageError,
      handlePreviewError,
      openCreateModal,
      openEditModal,
      saveProduct,
      openDeleteModal,
      deleteProduct
    }
  }
}
</script>

<style scoped>
.products-view {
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

.product-image {
  width: 80px;
  height: 60px;
  object-fit: cover;
  border-radius: 8px;
  border: 2px solid #e0e0e0;
  cursor: pointer;
}

.preview-image {
  max-width: 100%;
  height: 150px;
  object-fit: contain;
  border-radius: 8px;
  border: 2px solid #28a745;
}

.modal-lg {
  max-width: 800px;
}

.btn-group-vertical .btn {
  font-size: 0.875rem;
  padding: 0.5rem;
  text-align: left;
}

.btn-group-vertical .btn:hover {
  background-color: #28a745;
  color: white;
  border-color: #28a745;
}

/* Asegurar que la tabla no se rompa */
.table-responsive {
  overflow-x: visible;
}
</style>