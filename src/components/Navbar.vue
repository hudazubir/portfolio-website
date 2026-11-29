<template>
  <!-- Scroll progress bar (top edge of the window) -->
  <div class="fixed top-0 inset-x-0 h-0.5 z-[60] origin-left bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-400"
       :style="{ transform: `scaleX(${progress})` }" aria-hidden="true"></div>

  <header class="fixed inset-x-0 top-0 z-50 flex flex-col items-center px-3 sm:px-6 pointer-events-none transition-[padding] duration-500"
          :class="scrolled ? 'pt-3' : 'pt-5'">
    <!-- Floating pill -->
    <nav class="nav-enter pointer-events-auto relative w-full flex items-center justify-between gap-3 rounded-full border backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
         :class="scrolled
           ? 'max-w-3xl px-2 py-1.5 bg-white/85 dark:bg-gray-900/80 border-gray-200/80 dark:border-white/10 shadow-xl shadow-gray-900/10 dark:shadow-black/40'
           : 'max-w-5xl px-2.5 py-2 bg-white/60 dark:bg-gray-900/50 border-gray-200/60 dark:border-white/10 shadow-lg shadow-gray-900/5 dark:shadow-black/20'">

      <!-- Brand -->
      <a href="#home" class="group flex items-center gap-2.5 pr-2" aria-label="Nurhudazubir, back to top">
        <img :src="logoUrl" alt="" width="36" height="36"
             class="w-9 h-9 rounded-xl shadow-md shadow-emerald-500/20 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-12 group-hover:scale-110" />
        <span class="text-[15px] font-semibold tracking-tight text-gray-900 dark:text-white">
          Nurhuda<span class="text-emerald-500 transition-colors duration-300 group-hover:text-cyan-500">zubir</span>
        </span>
      </a>

      <!-- Desktop links with sliding pill -->
      <ul class="hidden md:flex relative items-center gap-1 text-sm font-medium text-gray-600 dark:text-gray-300">
        <span class="absolute inset-y-0 rounded-full bg-gray-900 dark:bg-white shadow-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              :style="{ left: `${pill.left}px`, width: `${pill.width}px`, opacity: pill.width ? 1 : 0 }"
              aria-hidden="true"></span>
        <li v-for="link in links" :key="link.id" :ref="(el) => { if (el) linkEls[link.id] = el }" class="relative z-10">
          <a :href="`#${link.id}`"
             :aria-current="activeSection === link.id ? 'page' : undefined"
             :class="activeSection === link.id ? 'text-white dark:text-gray-900' : 'hover:text-gray-900 dark:hover:text-white'"
             class="block px-4 py-2 rounded-full transition-colors duration-300">
            {{ link.label }}
          </a>
        </li>
      </ul>

      <!-- Right controls -->
      <div class="flex items-center gap-1.5">
        <a v-if="resumeReady" :href="resumeUrl" :download="resumeFileName"
           class="hidden md:flex btn-shine items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium bg-gray-900 text-white dark:bg-white dark:text-gray-900 hover:bg-emerald-500 dark:hover:bg-emerald-500 dark:hover:text-white transition-colors">
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Resume
        </a>

        <!-- Theme toggle: icon spins between sun and moon -->
        <button @click="toggleDark" :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
                class="w-9 h-9 flex items-center justify-center rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10 hover:text-emerald-500 dark:hover:text-emerald-400 active:scale-90 transition">
          <Transition mode="out-in"
                      enter-active-class="transition duration-300 ease-out" enter-from-class="opacity-0 rotate-90 scale-50"
                      leave-active-class="transition duration-150 ease-in" leave-to-class="opacity-0 -rotate-90 scale-50">
            <svg v-if="isDark" key="sun" viewBox="0 0 24 24" class="w-[18px] h-[18px]" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4.5"/><path d="M12 1.5v2.5M12 20v2.5M4.2 4.2l1.8 1.8M18 18l1.8 1.8M1.5 12H4M20 12h2.5M4.2 19.8 6 18M18 6l1.8-1.8"/>
            </svg>
            <svg v-else key="moon" viewBox="0 0 24 24" class="w-[18px] h-[18px]" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/>
            </svg>
          </Transition>
        </button>

        <!-- Hamburger (mobile) -->
        <button @click="isOpen = !isOpen" :aria-expanded="isOpen" aria-label="Menu"
                class="md:hidden relative w-9 h-9 flex items-center justify-center rounded-full bg-gray-900 dark:bg-white">
          <span class="absolute w-4 h-0.5 bg-white dark:bg-gray-900 rounded-full transition-all duration-300" :class="isOpen ? 'rotate-45' : '-translate-y-1'"></span>
          <span class="absolute w-4 h-0.5 bg-white dark:bg-gray-900 rounded-full transition-all duration-300" :class="isOpen ? '-rotate-45' : 'translate-y-1'"></span>
        </button>
      </div>
    </nav>

    <!-- Mobile dropdown card -->
    <Transition enter-active-class="transition duration-300 ease-out" enter-from-class="opacity-0 -translate-y-3 scale-95"
                leave-active-class="transition duration-200 ease-in" leave-to-class="opacity-0 -translate-y-3 scale-95">
      <div v-if="isOpen" class="md:hidden pointer-events-auto mt-2 w-full origin-top rounded-3xl border border-gray-200/80 dark:border-white/10 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl shadow-2xl p-2">
        <ul class="flex flex-col gap-1 text-base font-medium text-gray-700 dark:text-gray-200">
          <li v-for="(link, i) in links" :key="link.id" class="menu-item" :style="{ animationDelay: `${60 + i * 60}ms` }">
            <a :href="`#${link.id}`" @click="isOpen = false"
               :class="activeSection === link.id ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-900' : 'hover:bg-gray-100 dark:hover:bg-white/5'"
               class="flex items-center justify-between px-4 py-3 rounded-2xl transition-colors">
              {{ link.label }}
              <svg class="w-4 h-4 opacity-50" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m9 18 6-6-6-6"/></svg>
            </a>
          </li>
          <li v-if="resumeReady" class="menu-item pt-1" :style="{ animationDelay: `${60 + links.length * 60}ms` }">
            <a :href="resumeUrl" :download="resumeFileName" @click="isOpen = false"
               class="flex items-center justify-center gap-1.5 px-4 py-3 rounded-2xl text-sm font-medium bg-emerald-500 text-white">
              Download Resume
            </a>
          </li>
        </ul>
      </div>
    </Transition>
  </header>
</template>

<script setup>
import { ref, reactive, watch, nextTick, onMounted, onUnmounted } from 'vue'

import { resume } from '../data/resume'

// Resume settings live in src/data/resume.js
const { ready: resumeReady, url: resumeUrl, fileName: resumeFileName } = resume
const logoUrl = `${import.meta.env.BASE_URL}favicon.svg`

const isOpen = ref(false)
const activeSection = ref('home')
const isDark = ref(document.documentElement.classList.contains('dark'))

function applyTheme(dark) {
  document.documentElement.classList.toggle('dark', dark)
  try { localStorage.setItem('theme', dark ? 'dark' : 'light') } catch {}
}

function toggleDark() {
  isDark.value = !isDark.value
  applyTheme(isDark.value)
}

const links = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

// ---- Sliding active pill (desktop) ----
const linkEls = {}
const pill = reactive({ left: 0, width: 0 })

function movePill() {
  const el = linkEls[activeSection.value]
  if (!el) return
  pill.left = el.offsetLeft
  pill.width = el.offsetWidth
}
watch(activeSection, () => nextTick(movePill))

// ---- Scroll progress + compact mode ----
const progress = ref(0)
const scrolled = ref(false)
let scrollFrame = 0

function onScroll() {
  if (scrollFrame) return
  scrollFrame = requestAnimationFrame(() => {
    scrollFrame = 0
    const max = document.documentElement.scrollHeight - window.innerHeight
    progress.value = max > 0 ? Math.min(window.scrollY / max, 1) : 0
    scrolled.value = window.scrollY > 24
    updateActive(max)
  })
}

// Active link = the section crossing the middle of the screen.
// At the very bottom, the last section wins (short sections like Contact never reach the middle).
function updateActive(max) {
  if (window.scrollY >= max - 2) {
    activeSection.value = links[links.length - 1].id
    return
  }
  const middle = window.innerHeight / 2
  let current = links[0].id
  for (const link of links) {
    const el = document.getElementById(link.id)
    if (el && el.getBoundingClientRect().top <= middle) current = link.id
  }
  activeSection.value = current
}

const onKey = (e) => { if (e.key === 'Escape') isOpen.value = false }

onMounted(() => {
  movePill()
  document.fonts?.ready.then(movePill)
  window.addEventListener('resize', movePill)
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
  onScroll()

  // Theme: saved choice, else system preference (index.html already applied it before paint)
  let saved = null
  try { saved = localStorage.getItem('theme') } catch {}
  isDark.value = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
  applyTheme(isDark.value)
})

onUnmounted(() => {
  window.removeEventListener('resize', movePill)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
  cancelAnimationFrame(scrollFrame)
})
</script>
