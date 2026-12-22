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

        <!-- Ko-fi support button (same link, colour and text as the official Ko-fi widget,
             built natively because the widget's document.writeln() would wipe a Vue page).
             Normal click opens the Ko-fi popup; Ctrl/Cmd/middle-click still opens a new tab. -->
        <div class="anim-rise mt-5 flex justify-center lg:justify-start" style="--d: 760ms">
          <a :href="kofiUrl" target="_blank" rel="noopener" title="Support me on ko-fi.com"
             aria-haspopup="dialog" @click="onKofiClick"
             class="kofi-btn group inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-white shadow-md shadow-[#72a4f2]/30 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#72a4f2]/40"
             style="background-color: #72a4f2;">
            <img src="https://storage.ko-fi.com/cdn/cup-border.png" alt="" width="22" height="15" class="kofi-cup h-[15px] w-[22px]" loading="lazy" />
            Support me on Ko-fi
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

    <!-- Ko-fi popup modal (official Ko-fi embed in an iframe).
         Floating centered card on all screen sizes. -->
    <Teleport to="body">
      <Transition name="kofi-modal">
        <div v-if="kofiOpen" class="fixed inset-0 z-100 flex items-center justify-center p-4 sm:p-6"
             @click.self="closeKofi">
          <div class="absolute inset-0 bg-gray-950/50 backdrop-blur-md" aria-hidden="true" @click="closeKofi"></div>

          <div role="dialog" aria-modal="true" aria-labelledby="kofi-title" aria-describedby="kofi-desc"
               class="kofi-panel relative w-full max-w-[420px] max-h-[calc(100dvh-2rem)] flex flex-col bg-white dark:bg-gray-900 rounded-[28px] shadow-2xl shadow-black/30 ring-1 ring-black/5 dark:ring-white/10 overflow-hidden">

            <!-- Header band -->
            <div class="kofi-hero relative shrink-0 px-6 pt-6 pb-5 sm:pt-7 sm:pb-6 text-center text-white overflow-hidden">
              <span class="absolute -top-10 -left-8 w-32 h-32 rounded-full bg-white/15" aria-hidden="true"></span>
              <span class="absolute -bottom-14 -right-6 w-40 h-40 rounded-full bg-white/10" aria-hidden="true"></span>

              <button ref="kofiCloseBtn" type="button" @click="closeKofi" aria-label="Close"
                      class="absolute top-3.5 right-3.5 w-9 h-9 rounded-full flex items-center justify-center bg-white/20 hover:bg-white/35 backdrop-blur transition-colors focus-visible:outline-2 focus-visible:outline-white">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/></svg>
              </button>

              <div class="relative mx-auto mb-3 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white shadow-lg shadow-black/10 flex items-center justify-center rotate-[-6deg]">
                <img src="https://storage.ko-fi.com/cdn/cup-border.png" alt="" width="36" height="24" class="kofi-cup w-9 h-6" />
              </div>
              <h2 id="kofi-title" class="relative text-xl font-bold tracking-tight">Buy me a coffee</h2>
              <p id="kofi-desc" class="relative mt-1 text-sm text-white/85 max-w-[17rem] mx-auto leading-relaxed">
                If my work helped you, a coffee keeps me building. Thank you! 💙
              </p>
            </div>

            <!-- Ko-fi embed: the official Ko-fi iframe code, unchanged (fixed 712px height,
                 as Ko-fi designs it). The box scrolls if the screen is shorter. -->
            <div class="relative flex-1 min-h-0 overflow-y-auto overscroll-contain bg-[#f9f9f9]">
              <!-- Skeleton until Ko-fi has loaded -->
              <div v-if="!kofiLoaded" class="absolute inset-x-0 top-0 p-5 flex flex-col gap-4 animate-pulse" aria-hidden="true">
                <div class="mx-auto w-20 h-20 rounded-full bg-gray-200"></div>
                <div class="mx-auto h-3 w-1/2 rounded bg-gray-200"></div>
                <div class="h-11 rounded-lg bg-gray-200"></div>
                <div class="h-11 rounded-lg bg-gray-200"></div>
                <div class="h-24 rounded-lg bg-gray-200"></div>
                <div class="h-11 rounded-full bg-[#72a4f2]/30"></div>
              </div>
              <iframe id="kofiframe" :src="kofiEmbedUrl" style="border:none;width:100%;padding:4px;background:#f9f9f9;" height="712" title="wiuzzmie"
                      class="block transition-opacity duration-500" :class="kofiLoaded ? 'opacity-100' : 'opacity-0'"
                      @load="kofiLoaded = true"></iframe>
            </div>

            <!-- Footer -->
            <div class="shrink-0 flex items-center justify-between gap-3 px-5 py-3 text-xs text-gray-500 dark:text-gray-400 border-t border-gray-100 dark:border-gray-800">
              <span class="inline-flex items-center gap-1.5">
                <svg class="w-3.5 h-3.5 text-emerald-500" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>
                Secure payment via Ko-fi
              </span>
              <a :href="kofiUrl" target="_blank" rel="noopener" class="font-semibold text-[#4f86e0] hover:underline">Open in new tab ↗</a>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<script setup>
import { ref, watch, nextTick, onMounted, onUnmounted } from 'vue'
import Hero3D from './Hero3D.vue'

// Ko-fi popup
const kofiUrl = 'https://ko-fi.com/W3O22CVZK2'
// Exactly the src from Ko-fi's official embed code
const kofiEmbedUrl = 'https://ko-fi.com/wiuzzmie/?hidefeed=true&widget=true&embed=true&preview=true'
const kofiOpen = ref(false)
const kofiLoaded = ref(false)
const kofiCloseBtn = ref(null)
let kofiOpener = null

// Ko-fi's embed breaks inside an iframe on phones/tablets, so there the
// button just opens the full Ko-fi page in a new tab (popup is desktop only)
const kofiNoPopup = window.matchMedia('(max-width: 639px), (pointer: coarse)')

function onKofiClick(e) {
  // Let Ctrl/Cmd/Shift/middle-click open Ko-fi in a new tab as usual
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
  if (kofiNoPopup.matches) return
  e.preventDefault()
  kofiOpener = e.currentTarget
  kofiLoaded.value = false
  kofiOpen.value = true
}
function closeKofi() {
  kofiOpen.value = false
}
function onKofiKey(e) {
  if (e.key === 'Escape') closeKofi()
}

watch(kofiOpen, async (open) => {
  // Lock page scroll while the popup is open, return focus to the button on close
  document.documentElement.style.overflow = open ? 'hidden' : ''
  if (open) {
    window.addEventListener('keydown', onKofiKey)
    await nextTick()
    kofiCloseBtn.value?.focus()
  } else {
    window.removeEventListener('keydown', onKofiKey)
    kofiOpener?.focus()
  }
})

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
  window.removeEventListener('keydown', onKofiKey)
  document.documentElement.style.overflow = ''
  desktopQuery.removeEventListener('change', onDesktopChange)
})
</script>

<style scoped>
/* Ko-fi cup wiggle, same rhythm as the official widget */
@keyframes kofi-wiggle {
  0%, 60%, 100% { transform: rotate(0) scale(1); }
  75% { transform: scale(1.12); }
  84%, 92% { transform: rotate(-10deg) scale(1.1); }
  88%, 96% { transform: rotate(10deg) scale(1.1); }
}
.kofi-cup { animation: kofi-wiggle 3s infinite; }
@media (prefers-reduced-motion: reduce) {
  .kofi-cup { animation: none; }
}

/* Ko-fi modal header gradient */
.kofi-hero { background: linear-gradient(135deg, #72a4f2 0%, #5b8def 55%, #34d399 140%); }

/* Ko-fi modal enter/leave: fade backdrop, floating card pops in */
.kofi-modal-enter-active,
.kofi-modal-leave-active { transition: opacity 0.3s ease; }
.kofi-modal-enter-active .kofi-panel { transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease; }
.kofi-modal-leave-active .kofi-panel { transition: transform 0.25s ease-in, opacity 0.2s ease-in; }
.kofi-modal-enter-from,
.kofi-modal-leave-to { opacity: 0; }
.kofi-modal-enter-from .kofi-panel,
.kofi-modal-leave-to .kofi-panel { transform: translateY(24px) scale(0.94); opacity: 0; }
@media (prefers-reduced-motion: reduce) {
  .kofi-modal-enter-active .kofi-panel,
  .kofi-modal-leave-active .kofi-panel { transition: none; }
}
</style>
