<template>
  <div class="login-container">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-md-5 col-lg-4">
          <div class="card shadow-lg border-0">
            <div class="card-body p-5">
              <div class="text-center mb-4">
                <i class="bi bi-lock-fill text-primary" style="font-size: 3rem;"></i>
                <h2 class="mt-3">Iniciar Sesión</h2>
                <p class="text-muted">Ingresa tus credenciales</p>
              </div>

              <AlertMessage 
                v-if="errorMessage" 
                type="danger" 
                :message="errorMessage"
                title="Error:"
                @close="errorMessage = ''"
              />

              <form @submit.prevent="handleLogin">
                <div class="mb-3">
                  <label for="username" class="form-label">
                    <i class="bi bi-person-fill me-2"></i>Usuario
                  </label>
                  <input
                    type="text"
                    class="form-control"
                    id="username"
                    v-model="credentials.username"
                    placeholder="Ingresa tu usuario"
                    required
                  />
                </div>

                <div class="mb-3">
                  <label for="password" class="form-label">
                    <i class="bi bi-key-fill me-2"></i>Contraseña
                  </label>
                  <input
                    type="password"
                    class="form-control"
                    id="password"
                    v-model="credentials.password"
                    placeholder="Ingresa tu contraseña"
                    required
                  />
                </div>

                <button 
                  type="submit" 
                  class="btn btn-primary w-100 py-2"
                  :disabled="loading"
                >
                  <span v-if="loading">
                    <span class="spinner-border spinner-border-sm me-2"></span>
                    Iniciando sesión...
                  </span>
                  <span v-else>
                    <i class="bi bi-box-arrow-in-right me-2"></i>
                    Iniciar Sesión
                  </span>
                </button>
              </form>

              <div class="mt-4 text-center">
                <small class="text-muted">
                  <i class="bi bi-info-circle me-1"></i>
                  Usuario de prueba: <strong>admin</strong> / Contraseña: <strong>admin123</strong>
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { authService } from '../services/api'
import AlertMessage from '../components/AlertMessage.vue'

export default {
  name: 'LoginView',
  components: {
    AlertMessage
  },
  setup() {
    const router = useRouter()
    const credentials = ref({
      username: '',
      password: ''
    })
    const errorMessage = ref('')
    const loading = ref(false)

    const handleLogin = async () => {
      loading.value = true
      errorMessage.value = ''

      try {
        const result = await authService.login(
          credentials.value.username,
          credentials.value.password
        )

        if (result.success) {
          router.push('/')
        } else {
          errorMessage.value = result.message
        }
      } catch (error) {
        errorMessage.value = 'Error al conectar con el servidor'
        console.error('Error en login:', error)
      } finally {
        loading.value = false
      }
    }

    return {
      credentials,
      errorMessage,
      loading,
      handleLogin
    }
  }
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
  background: #1a1a2e;
}

/* Fondo con patrón de dispositivos electrónicos */
.login-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: 
    linear-gradient(135deg, rgba(102, 126, 234, 0.9) 0%, rgba(118, 75, 162, 0.9) 100%),
    url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1920&q=80');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  z-index: 0;
}

/* Efecto de patrón tecnológico adicional */
.login-container::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    repeating-linear-gradient(
      90deg,
      transparent,
      transparent 2px,
      rgba(255, 255, 255, 0.03) 2px,
      rgba(255, 255, 255, 0.03) 4px
    ),
    repeating-linear-gradient(
      0deg,
      transparent,
      transparent 2px,
      rgba(255, 255, 255, 0.03) 2px,
      rgba(255, 255, 255, 0.03) 4px
    );
  z-index: 1;
  pointer-events: none;
}

.container {
  position: relative;
  z-index: 2;
}

.card {
  border-radius: 15px;
  backdrop-filter: blur(10px);
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
}

.form-control:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25);
}

/* Animación sutil de fondo */
@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}

.card {
  animation: float 6s ease-in-out infinite;
}
</style>