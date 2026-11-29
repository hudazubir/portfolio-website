<template>
  <section id="projects" class="relative py-20 px-6 overflow-hidden bg-gradient-to-b from-white via-gray-50 to-white dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
    <!-- Subtle animated background blobs -->
    <div class="absolute inset-0 -z-10 pointer-events-none" aria-hidden="true">
      <div class="anim-drift absolute top-10 left-1/4 w-96 h-96 rounded-full bg-emerald-200/30 dark:bg-emerald-500/10 blur-3xl"></div>
      <div class="anim-drift absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-cyan-200/30 dark:bg-cyan-500/10 blur-3xl" style="animation-delay: -10s;"></div>
    </div>

    <div class="max-w-6xl mx-auto">
      <!-- Header -->
      <div v-reveal class="text-center mb-10">
        <span class="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-3 py-1 border border-emerald-200 dark:border-emerald-800 rounded-full">Featured Work</span>
        <h2 class="text-4xl sm:text-5xl font-bold mt-4 mb-4 text-gray-900 dark:text-white">
          Projects &amp; <span class="text-shimmer">Experiments</span>
        </h2>
        <p class="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">A collection of web applications built with modern technologies</p>
      </div>

      <!-- Tag filter -->
      <div v-reveal="100" class="flex flex-wrap justify-center gap-2 mb-10" role="tablist" aria-label="Filter projects">
        <button
          v-for="tag in filters"
          :key="tag"
          role="tab"
          :aria-selected="filter === tag"
          @click="filter = tag"
          class="px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-300"
          :class="filter === tag
            ? 'bg-gray-900 text-white border-gray-900 dark:bg-white dark:text-gray-900 dark:border-white scale-105'
            : 'text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-400'"
        >
          {{ tag }}
          <span class="ml-1 text-xs opacity-60">{{ countFor(tag) }}</span>
        </button>
      </div>
      <p class="sm:hidden -mt-6 mb-4 text-center text-xs text-gray-400 dark:text-gray-500">Swipe to see more →</p>

      <!-- Projects: swipe on mobile, bento grid from sm up. Re-animates when the filter changes. -->
      <Transition mode="out-in" enter-active-class="transition duration-300" enter-from-class="opacity-0" leave-active-class="transition duration-200" leave-to-class="opacity-0">
        <div
          :key="filter"
          class="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory -mx-6 px-6 sm:mx-0 sm:px-0 pb-4 sm:pb-0 [scrollbar-width:none]"
        >
          <article
            v-for="(p, i) in visible"
            :key="p.title"
            v-reveal.card="i * 110"
            class="project-card group relative shrink-0 w-[85%] sm:w-auto snap-center"
            :class="layout[i].classes"
            :style="{ '--c1': p.colors[0], '--c2': p.colors[1] }"
          >
            <!-- Soft colour glow behind the card -->
            <div class="absolute -inset-1 rounded-3xl opacity-0 group-hover:opacity-60 blur-xl transition-opacity duration-500 -z-10"
                 style="background: linear-gradient(120deg, var(--c1), var(--c2))" aria-hidden="true"></div>

            <!-- Rotating gradient border (visible on hover) -->
            <div class="card-border h-full rounded-2xl p-px">
              <div v-tilt
                   class="relative h-full rounded-[15px] overflow-hidden bg-slate-900 flex flex-col will-change-transform"
                   :class="layout[i].wide ? 'lg:flex-row' : ''">
                <!-- Cursor spotlight -->
                <div class="spotlight absolute inset-0 z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true"></div>

                <!-- Screenshot (wipes in when revealed) -->
                <a :href="p.demo" target="_blank" rel="noopener"
                   class="img-wipe relative block overflow-hidden bg-slate-800 aspect-[16/10] shrink-0"
                   :class="layout[i].wide ? 'lg:aspect-auto lg:w-[58%]' : ''"
                   :aria-label="`Open ${p.title} live demo`">
                  <img :src="imageUrl(p.image)" :alt="`Screenshot of ${p.title}`" loading="lazy"
                       class="w-full h-full object-cover object-top transition duration-700 ease-out group-hover:scale-[1.06] group-hover:brightness-75" />
                  <div class="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent" aria-hidden="true"></div>
                  <!-- "Visit" pill on hover -->
                  <span class="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                    <span class="flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 text-gray-900 text-sm font-semibold shadow-xl opacity-0 translate-y-3 scale-90 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 transition-all duration-400">
                      Visit site
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M7 17 17 7M8 7h9v9"/></svg>
                    </span>
                  </span>
                </a>

                <!-- Text -->
                <div class="relative p-6 sm:p-7 flex flex-col grow" :class="layout[i].wide ? 'lg:justify-center' : ''">
                  <span class="absolute top-4 right-5 font-mono text-4xl font-bold text-white/5 group-hover:text-white/10 transition-colors select-none" aria-hidden="true">
                    {{ String(i + 1).padStart(2, '0') }}
                  </span>
                  <h3 class="font-bold text-xl text-white mb-3 pr-12">
                    <span class="bg-[length:0%_2px] group-hover:bg-[length:100%_2px] bg-no-repeat bg-left-bottom transition-[background-size] duration-500 pb-0.5"
                          style="background-image: linear-gradient(90deg, var(--c1), var(--c2))">{{ p.title }}</span>
                  </h3>
                  <p class="text-sm text-gray-400 mb-6 leading-relaxed grow" :class="layout[i].wide ? 'lg:grow-0 lg:text-[15px]' : ''">{{ p.description }}</p>

                  <div class="flex gap-2 flex-wrap mb-6">
                    <span v-for="(tag, t) in p.tags" :key="tag"
                          class="text-xs font-semibold text-cyan-300 bg-cyan-500/10 px-3 py-1 rounded-lg border border-cyan-500/20 transition-transform duration-300 group-hover:-translate-y-0.5"
                          :style="{ transitionDelay: `${t * 50}ms` }">
                      {{ tag }}
                    </span>
                  </div>

                  <div class="flex items-center gap-5">
                    <a :href="p.demo" target="_blank" rel="noopener" class="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300 group/link transition-colors">
                      Live Demo
                      <svg class="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </a>
                    <a v-if="p.repo" :href="p.repo" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-400 hover:text-white transition-colors">
                      <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.2-3.1-.1-.4-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/></svg>
                      Code
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </Transition>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { projects } from '../data/projects'

const imageUrl = (file) => `${import.meta.env.BASE_URL}projects/${file}`

// ---- Filter by tag ----
const filter = ref('All')
const filters = computed(() => ['All', ...new Set(projects.flatMap((p) => p.tags))])
const countFor = (tag) => (tag === 'All' ? projects.length : projects.filter((p) => p.tags.includes(tag)).length)
const visible = computed(() => (filter.value === 'All' ? projects : projects.filter((p) => p.tags.includes(filter.value))))

// ---- Bento layout ----
// Desktop (3 cols): repeating rhythm wide, narrow, narrow, wide … ; last card stretches to fill its row.
// Tablet (2 cols): an odd last card spans both columns.
const LG = { 1: 'lg:col-span-1', 2: 'lg:col-span-2', 3: 'lg:col-span-3' }
const layout = computed(() => {
  const n = visible.value.length
  const rhythm = [2, 1, 1, 2]
  let col = 0
  return visible.value.map((_, i) => {
    let span = rhythm[i % 4]
    if (col + span > 3) span = 3 - col
    if (i === n - 1) span = 3 - col // fill the rest of the last row
    col = (col + span) % 3
    const smSpan = n % 2 === 1 && i === n - 1 ? 'sm:col-span-2' : 'sm:col-span-1'
    return { wide: span >= 2, classes: `${LG[span]} ${smSpan}` }
  })
})
</script>
