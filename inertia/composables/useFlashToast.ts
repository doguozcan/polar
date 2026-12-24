import { watch } from 'vue'
import { usePage } from '@inertiajs/vue3'
import { useToast } from '@nuxt/ui/composables/useToast'

export function useFlashToast() {
  const page = usePage()
  const toast = useToast()

  watch(
    () => page.flash,
    (flash) => {
      if (flash.success) {
        toast.add({ title: flash.success, color: 'success', icon: 'i-lucide-circle-check' })
      }

      if (flash.error) {
        toast.add({ title: flash.error, color: 'error', icon: 'i-lucide-circle-exclamation-point' })
      }
    },
    { immediate: true, deep: true }
  )
}
