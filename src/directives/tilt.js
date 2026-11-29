// v-tilt: subtle 3D tilt that follows the mouse, plus sets --mx/--my
// so a `.spotlight` child can glow under the cursor.
// Only runs on devices with a real mouse, and never for reduced-motion users.

const MAX_DEG = 6

export default {
  mounted(el) {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!canHover || reduced) return

    let frame = 0

    const onMove = (e) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width   // 0..1
        const y = (e.clientY - r.top) / r.height   // 0..1
        el.style.setProperty('--mx', `${x * 100}%`)
        el.style.setProperty('--my', `${y * 100}%`)
        el.style.transition = 'transform 0.12s ease-out, border-color 0.5s, box-shadow 0.5s'
        el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * MAX_DEG * 2}deg) rotateY(${(x - 0.5) * MAX_DEG * 2}deg) translateY(-4px)`
      })
    }

    const onLeave = () => {
      cancelAnimationFrame(frame)
      el.style.transition = 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.5s, box-shadow 0.5s'
      el.style.transform = ''
    }

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    el._tiltCleanup = () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  },
  unmounted(el) {
    el._tiltCleanup?.()
  },
}
