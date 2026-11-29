<template>
  <section id="home" class="relative overflow-hidden px-6 pt-28 pb-16 lg:min-h-[92vh] flex items-center bg-gradient-to-b from-white via-gray-50 to-white dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">

    <!-- Soft background glow + dotted grid -->
    <div class="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div class="anim-drift absolute -top-24 right-[-10%] w-[32rem] h-[32rem] rounded-full bg-emerald-200/40 dark:bg-emerald-500/10 blur-3xl"></div>
      <div class="anim-drift absolute bottom-[-20%] left-[-10%] w-[28rem] h-[28rem] rounded-full bg-cyan-100/50 dark:bg-cyan-500/5 blur-3xl" style="animation-delay: -8s; animation-duration: 26s;"></div>
      <div class="absolute inset-0 opacity-[0.35] dark:opacity-[0.15] [background-image:radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)]"></div>
    </div>

    <div class="relative z-10 max-w-6xl w-full mx-auto grid lg:grid-cols-[1fr_1fr] gap-12 lg:gap-14 items-center">
      <!-- Left: intro + about -->
      <div class="text-center lg:text-left">
        <span class="anim-rise inline-flex items-center gap-2 text-sm font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-4 py-1.5 rounded-full mb-6 border border-emerald-100 dark:border-emerald-900">
          <span class="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
          Available for opportunities
        </span>

        <h1 class="text-5xl sm:text-6xl font-bold text-gray-900 dark:text-white tracking-tight mb-5 leading-[1.1]">
          <span class="anim-rise inline-block" style="--d: 120ms">Hi, I'm</span> <br />
          <span class="anim-rise relative inline-block" style="--d: 260ms">
            Nurhudazubir
            <svg class="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 200 8" preserveAspectRatio="none" aria-hidden="true">
              <path class="anim-draw" pathLength="1" d="M0,5 Q50,0 100,5 T200,5" stroke="#34d399" stroke-width="4" fill="none" stroke-linecap="round"/>
            </svg>
          </span>
        </h1>

        <p class="anim-rise text-2xl sm:text-3xl font-semibold mb-5 h-10" style="--d: 420ms" aria-live="polite">
          <span class="text-emerald-500">{{ typed }}</span><span class="typing-cursor text-emerald-500 font-light" aria-hidden="true">|</span>
        </p>

        <!-- About -->
        <p class="anim-rise text-base sm:text-lg text-gray-500 dark:text-gray-400 max-w-xl mx-auto lg:mx-0 mb-6 leading-relaxed" style="--d: 540ms">
          I'm a software developer who's chosen to focus on front-end — building clean,
          responsive interfaces that actually feel good to use. Right now I'm diving deeper
          into the front-end world, especially exploring how AI can make the development
          process faster and smarter.
        </p>

        <!-- Skills as chips -->
        <div class="flex flex-wrap justify-center lg:justify-start gap-2 mb-8 max-w-md lg:max-w-xl mx-auto lg:mx-0">
          <span v-for="(skill, i) in allSkills" :key="skill"
                :style="{ '--d': `${620 + i * 40}ms` }"
                class="anim-rise px-3 py-1 rounded-full text-xs font-medium text-gray-700 dark:text-gray-300 bg-white/70 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            {{ skill }}
          </span>
        </div>

        <div class="anim-rise flex flex-col sm:flex-row gap-3 justify-center lg:justify-start items-center lg:mt-2" style="--d: 680ms">
          <a href="#projects" class="btn-shine bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-8 py-3.5 rounded-full text-sm font-medium hover:bg-emerald-500 dark:hover:bg-emerald-500 dark:hover:text-white transition-all hover:scale-105 shadow-lg shadow-gray-900/10 dark:shadow-black/30">
            View My Work
          </a>
          <a href="#contact" class="text-gray-700 dark:text-gray-300 px-8 py-3.5 rounded-full text-sm font-medium border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all">
            Get In Touch →
          </a>
        </div>
      </div>

      <!-- Right: interactive 3D scene (desktop only; three.js never loads on mobile) -->
      <div class="hidden lg:block relative anim-rise" style="--d: 300ms">
        <div class="absolute inset-[12%] rounded-full bg-gradient-to-tr from-emerald-400/25 to-cyan-400/25 blur-3xl" aria-hidden="true"></div>
        <Hero3D v-if="isDesktop" class="relative aspect-square w-full max-w-[540px] mx-auto" />

        <!-- Floating badge -->
        <div class="anim-float absolute top-4 right-0 flex items-center gap-3 bg-white/90 dark:bg-gray-800/90 backdrop-blur rounded-2xl px-4 py-3 shadow-xl border border-gray-100 dark:border-gray-700 pointer-events-none">
          <span class="w-9 h-9 rounded-xl bg-emerald-500 text-white flex items-center justify-center text-lg">⚡</span>
          <div class="text-left">
            <p class="text-sm font-semibold text-gray-900 dark:text-white leading-tight">Building with Vue 3</p>
            <p class="text-xs text-gray-500 dark:text-gray-400">one component at a time</p>
          </div>
        </div>

        <p class="absolute bottom-2 inset-x-0 text-center text-xs text-gray-400 dark:text-gray-500 pointer-events-none">Drag to rotate ↻</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import Hero3D from './Hero3D.vue'

// 3D scene only on desktop (lg = 1024px+), so phones never download three.js
const desktopQuery = window.matchMedia('(min-width: 1024px)')
const isDesktop = ref(desktopQuery.matches)
const onDesktopChange = (e) => (isDesktop.value = e.matches)
desktopQuery.addEventListener('change', onDesktopChange)

// Your skills, shown as chips. Edit here only.
const skillGroups = [
  { key: 'frontend', items: ['Vue.js', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3'] },
  { key: 'backend', items: ['Node.js', 'PHP', 'MySQL', 'REST API'] },
  { key: 'tools', items: ['Git', 'GitHub', 'VS Code', 'Figma', 'Vite'] },
]
const allSkills = skillGroups.flatMap((g) => g.items)

// Roles shown in the typing line. Edit freely.
const roles = ['Front-end Developer', 'Vue.js Developer', 'UI Enthusiast', 'Lifelong Learner']

const typed = ref(roles[0])
let timer
let roleIndex = 0
let charIndex = roles[0].length
let deleting = true

function tick() {
  const current = roles[roleIndex]

  if (deleting) {
    charIndex--
    typed.value = current.slice(0, charIndex)
    if (charIndex === 0) {
      deleting = false
      roleIndex = (roleIndex + 1) % roles.length
      timer = setTimeout(tick, 400)
      return
    }
    timer = setTimeout(tick, 40)
  } else {
    const next = roles[roleIndex]
    charIndex++
    typed.value = next.slice(0, charIndex)
    if (charIndex === next.length) {
      deleting = true
      timer = setTimeout(tick, 2000) // pause on the full word
      return
    }
    timer = setTimeout(tick, 80)
  }
}

onMounted(() => {
  // Respect users who prefer less motion: keep the first role static
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  timer = setTimeout(tick, 2000)
})

onUnmounted(() => {
  clearTimeout(timer)
  desktopQuery.removeEventListener('change', onDesktopChange)
})
</script>
