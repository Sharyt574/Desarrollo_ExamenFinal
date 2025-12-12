<template>
  <div id="app">
    <NavBar v-if="isAuthenticated" />
    <router-view />
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import NavBar from './components/NavBar.vue'
import { authService } from './services/api'

export default {
  name: 'App',
  components: {
    NavBar
  },
  setup() {
    const router = useRouter()
    const isAuthenticated = ref(false)

    const checkAuth = () => {
      isAuthenticated.value = authService.isAuthenticated()
    }

    onMounted(() => {
      checkAuth()
      // Escuchar cambios en el storage
      window.addEventListener('storage', checkAuth)
    })

    // Actualizar autenticación cuando cambie la ruta
    router.afterEach(() => {
      checkAuth()
    })

    return {
      isAuthenticated
    }
  }
}
</script>

<style>
#app {
  min-height: 100vh;
  background-color: #f8f9fa;
}

body {
  margin: 0;
  padding: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}
</style>