import confetti from 'canvas-confetti'
import { useLocalStorage } from '@vueuse/core'

export const confettiEnabled = useLocalStorage('confetti-enabled', true)

export const celebrate = () => {
  if (!confettiEnabled.value) {
    return
  }

  confetti({
    particleCount: 120,
    spread: 80,
    origin: { y: 0.6 },
    disableForReducedMotion: true,
  })
}
