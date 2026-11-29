<template>
  <section id="contact" class="px-6 pt-14 pb-8">
    <div class="max-w-6xl mx-auto">
      <!-- Compact CTA card -->
      <div v-reveal class="cta-card relative overflow-hidden rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-gray-900 px-6 py-8 sm:px-10 sm:py-10">
        <!-- Decorative glow -->
        <div class="anim-drift pointer-events-none absolute -top-24 -right-16 w-72 h-72 rounded-full bg-emerald-300/30 dark:bg-emerald-500/15 blur-3xl" aria-hidden="true"></div>
        <div class="anim-drift pointer-events-none absolute -bottom-28 left-1/3 w-72 h-72 rounded-full bg-cyan-300/25 dark:bg-cyan-500/10 blur-3xl" style="animation-delay: -9s;" aria-hidden="true"></div>

        <div class="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <!-- Text -->
          <div class="text-center lg:text-left">
            <p class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2">
              <span class="relative flex w-2 h-2">
                <span class="absolute inline-flex w-full h-full rounded-full bg-emerald-400 opacity-75 animate-ping"></span>
                <span class="relative inline-flex w-2 h-2 rounded-full bg-emerald-500"></span>
              </span>
              Open to opportunities
            </p>
            <h2 class="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              Let's build something <span class="text-shimmer">together</span>.
            </h2>
            <p class="mt-1.5 text-sm sm:text-base text-gray-500 dark:text-gray-400">Got a role, project or idea? My inbox is always open.</p>
          </div>

          <!-- Actions -->
          <div class="flex flex-wrap items-center justify-center lg:justify-end gap-2.5">
            <!-- Email + copy -->
            <div class="flex items-center rounded-full bg-gray-900 dark:bg-white shadow-lg shadow-gray-900/10 dark:shadow-black/30">
              <a :href="`mailto:${email}`"
                 class="btn-shine flex items-center gap-2 pl-5 pr-3 py-3 rounded-l-full text-sm font-medium text-white dark:text-gray-900">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
                Email me
              </a>
              <span class="w-px h-5 bg-white/20 dark:bg-gray-900/15" aria-hidden="true"></span>
              <button @click="copyEmail" :aria-label="copied ? 'Email copied' : 'Copy email address'"
                      class="relative pl-3 pr-4 py-3 rounded-r-full text-white dark:text-gray-900 hover:text-emerald-300 dark:hover:text-emerald-600 transition-colors">
                <Transition mode="out-in" enter-active-class="transition duration-200" enter-from-class="opacity-0 scale-50" leave-active-class="transition duration-150" leave-to-class="opacity-0 scale-50">
                  <svg v-if="copied" key="ok" class="w-4 h-4 text-emerald-400 dark:text-emerald-600" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m5 13 4 4L19 7"/></svg>
                  <svg v-else key="copy" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>
                </Transition>
                <!-- Tooltip -->
                <Transition enter-active-class="transition duration-200" enter-from-class="opacity-0 translate-y-1" leave-active-class="transition duration-200" leave-to-class="opacity-0">
                  <span v-if="copied" class="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-emerald-500 px-2.5 py-1 text-xs font-medium text-white shadow-lg">Copied!</span>
                </Transition>
              </button>
            </div>

            <!-- Icon buttons stay together so they wrap as one row on mobile -->
            <div class="flex items-center gap-2.5">
            <!-- Resume download -->
            <a v-if="resume.ready" :href="resume.url" :download="resume.fileName" aria-label="Download resume" title="Download resume"
               class="group w-11 h-11 flex items-center justify-center rounded-full border border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300 bg-white/60 dark:bg-white/5 hover:border-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:-translate-y-1 transition-all duration-300">
              <!-- document with a download arrow -->
              <svg class="anim-wiggle w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M12 11v6m-2.5-2.5L12 17l2.5-2.5"/>
              </svg>
            </a>

            <!-- Social icons -->
            <a v-for="s in socials" :key="s.label" :href="s.href" target="_blank" rel="noopener" :aria-label="s.label" :title="s.label"
               class="group w-11 h-11 flex items-center justify-center rounded-full border border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300 bg-white/60 dark:bg-white/5 hover:border-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:-translate-y-1 transition-all duration-300">
              <svg class="anim-wiggle w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path :d="s.icon"/></svg>
            </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <footer class="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-center text-gray-400 dark:text-gray-500">
        <p>© {{ year }} Nurhudazubir <span class="hidden sm:inline">·</span><br class="sm:hidden" /> Built with Vue.js + Tailwind CSS</p>
        <a href="#home" class="group inline-flex items-center gap-1.5 hover:text-emerald-500 transition-colors">
          Back to top
          <svg class="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-1" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 19V5m-6 6 6-6 6 6"/></svg>
        </a>
      </footer>
    </div>
  </section>
</template>

<script setup>
import { ref, onUnmounted } from 'vue'
import { resume } from '../data/resume'

const email = 'nurhudazubir.dev@gmail.com'
const year = new Date().getFullYear()

const socials = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/nurhuda-zubir-8521ba300/',
    icon: 'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/hudazubir',
    icon: 'M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.2-3.1-.1-.4-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z',
  },
]

// Copy email to clipboard (falls back to opening the mail app)
const copied = ref(false)
let copyTimer
async function copyEmail() {
  try {
    await navigator.clipboard.writeText(email)
    copied.value = true
    clearTimeout(copyTimer)
    copyTimer = setTimeout(() => (copied.value = false), 1800)
  } catch {
    window.location.href = `mailto:${email}`
  }
}
onUnmounted(() => clearTimeout(copyTimer))
</script>
