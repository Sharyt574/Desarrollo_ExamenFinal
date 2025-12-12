<template>
  <transition name="fade">
    <div v-if="show" :class="alertClasses" role="alert">
      <i :class="iconClass" class="me-2"></i>
      <strong>{{ title }}</strong> {{ message }}
      <button type="button" class="btn-close" @click="close"></button>
    </div>
  </transition>
</template>

<script>
import { ref, computed } from 'vue'

export default {
  name: 'AlertMessage',
  props: {
    type: {
      type: String,
      default: 'success',
      validator: (value) => ['success', 'danger', 'warning', 'info'].includes(value)
    },
    message: {
      type: String,
      required: true
    },
    title: {
      type: String,
      default: ''
    },
    autoDismiss: {
      type: Boolean,
      default: true
    },
    duration: {
      type: Number,
      default: 3000
    }
  },
  emits: ['close'],
  setup(props, { emit }) {
    const show = ref(true)
    let timeout = null

    const alertClasses = computed(() => {
      return `alert alert-${props.type} alert-dismissible fade show d-flex align-items-center`
    })

    const iconClass = computed(() => {
      const icons = {
        success: 'bi bi-check-circle-fill',
        danger: 'bi bi-exclamation-triangle-fill',
        warning: 'bi bi-exclamation-circle-fill',
        info: 'bi bi-info-circle-fill'
      }
      return icons[props.type]
    })

    const close = () => {
      show.value = false
      if (timeout) clearTimeout(timeout)
      emit('close')
    }

    // Solo configurar auto-dismiss si está habilitado
    if (props.autoDismiss) {
      timeout = setTimeout(() => {
        close()
      }, props.duration)
    }

    return {
      show,
      alertClasses,
      iconClass,
      close
    }
  }
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>