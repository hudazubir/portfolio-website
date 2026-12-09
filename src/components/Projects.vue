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
      <div v-reveal="100" class="flex flex-wrap justify-center gap-2 mb-8" role="tablist" aria-label="Filter projects">
        <button
          v-for="tag in filters"
          :key="tag"
          role="tab"
          :aria-selected="filter === tag"
          @click="setFilter(tag)"
          class="px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-300"
          :class="filter === tag
            ? 'bg-gray-900 text-white border-gray-900 dark:bg-white dark:text-gray-900 dark:border-white'
            : 'text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-400'"
        >
          {{ tag }}
          <span class="ml-1 text-xs opacity-60">{{ countFor(tag) }}</span>
        </button>
      </div>

      <!-- ============ Coverflow carousel ============ -->
      <div
        v-reveal="150"
        ref="stage"
        class="carousel relative outline-none"
        tabindex="0"
        role="region"
        aria-roledescription="carousel"
        aria-label="Projects"
        @keydown.left.prevent="prev"
        @keydown.right.prevent="next"
        @mouseenter="paused = true"
        @mouseleave="paused = false"
        @focusin="paused = true"
        @focusout="paused = false"
        @pointerdown="onPointerDown"
        @pointerup="onPointerUp"
        @pointercancel="dragStartX = null"
      >
        <!-- All slides share one grid cell, so the stage is as tall as the tallest card -->
        <div class="grid py-4 [perspective:1400px]">
          <article
            v-for="(p, i) in visible"
            :key="p.title"
            class="slide project-card group relative [grid-area:1/1] justify-self-center w-[min(34rem,86vw)]"
            :class="offset(i) === 0 ? 'is-active' : 'cursor-pointer'"
            :style="slideStyle(i, p)"
            :aria-hidden="offset(i) !== 0"
            :aria-label="p.title"
            @click="offset(i) !== 0 && goTo(i)"
          >
            <!-- Colour glow under the active card ("lifted" look) -->
            <div class="glow absolute -inset-2 rounded-[1.75rem] blur-2xl -z-10 transition-opacity duration-700"
                 style="background: linear-gradient(120deg, var(--c1), var(--c2))" aria-hidden="true"></div>

            <!-- Side cards: clicks go to the card itself (brings it to the centre), not to its links -->
            <div class="card-border h-full rounded-2xl p-px bg-gray-200 dark:bg-white/10" :class="offset(i) === 0 ? '' : 'pointer-events-none'">
              <div class="relative h-full rounded-[15px] overflow-hidden bg-white dark:bg-slate-900 flex flex-col">
                <!-- Screenshot in a browser frame -->
                <a :href="p.demo" target="_blank" rel="noopener" :tabindex="offset(i) === 0 ? 0 : -1"
                   :aria-label="`Open ${p.title} live demo`"
                   class="relative block aspect-[16/10] overflow-hidden px-6 pt-6"
                   :class="offset(i) === 0 ? '' : 'pointer-events-none'"
                   style="background: linear-gradient(135deg, color-mix(in srgb, var(--c1) 22%, transparent), color-mix(in srgb, var(--c2) 22%, transparent))">
                  <div class="h-full rounded-t-lg overflow-hidden bg-white dark:bg-slate-800 shadow-xl ring-1 ring-black/5 dark:ring-white/10 transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
                    <div class="flex items-center gap-1.5 px-3 h-6 bg-gray-100 dark:bg-slate-700/80 border-b border-black/5 dark:border-white/5">
                      <span class="w-2 h-2 rounded-full bg-red-400/80"></span>
                      <span class="w-2 h-2 rounded-full bg-amber-400/80"></span>
                      <span class="w-2 h-2 rounded-full bg-emerald-400/80"></span>
                      <span class="ml-2 truncate text-[10px] text-gray-500 dark:text-gray-400 font-mono">{{ host(p.demo) }}</span>
                    </div>
                    <img :src="imageUrl(p.image)" :alt="`Screenshot of ${p.title}`" draggable="false"
                         class="w-full h-[calc(100%-1.5rem)] object-cover object-top select-none" />
                  </div>
                </a>

                <!-- Text -->
                <div class="p-6 flex flex-col grow">
                  <div class="flex items-start justify-between gap-3 mb-2">
                    <h3 class="font-bold text-xl text-gray-900 dark:text-white leading-snug">{{ p.title }}</h3>
                    <span class="shrink-0 font-mono text-xs text-gray-400 dark:text-gray-500 pt-1.5">{{ String(i + 1).padStart(2, '0') }} / {{ String(visible.length).padStart(2, '0') }}</span>
                  </div>
                  <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-3 mb-5">{{ p.description }}</p>

                  <div class="mt-auto flex items-center justify-between gap-3">
                    <div class="flex gap-1.5 flex-wrap">
                      <span v-for="tag in p.tags" :key="tag"
                            class="text-[11px] font-semibold px-2.5 py-1 rounded-md text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-white/5 border border-gray-200/70 dark:border-white/10">
                        {{ tag }}
                      </span>
                    </div>
                    <div class="flex items-center gap-3 shrink-0">
                      <a v-if="p.repo" :href="p.repo" target="_blank" rel="noopener" :tabindex="offset(i) === 0 ? 0 : -1"
                         :aria-label="`${p.title} source code on GitHub`" class="text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                        <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.2-3.1-.1-.4-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/></svg>
                      </a>
                      <a :href="p.demo" target="_blank" rel="noopener" :tabindex="offset(i) === 0 ? 0 : -1"
                         class="live-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold text-white shadow-md transition-transform duration-300 hover:scale-105">
                        Live Demo
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M7 17 17 7M8 7h9v9"/></svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>

        <!-- Arrows -->
        <template v-if="visible.length > 1">
          <button @click="prev" aria-label="Previous project"
                  class="nav-btn absolute left-0 sm:left-2 top-[38%] -translate-y-1/2 z-40">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m15 18-6-6 6-6"/></svg>
          </button>
          <button @click="next" aria-label="Next project"
                  class="nav-btn absolute right-0 sm:right-2 top-[38%] -translate-y-1/2 z-40">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m9 18 6-6-6-6"/></svg>
          </button>
        </template>
      </div>

      <!-- Dots + autoplay progress -->
      <div v-if="visible.length > 1" class="mt-6 flex items-center justify-center gap-2" role="tablist" aria-label="Choose project">
        <button v-for="(p, i) in visible" :key="p.title" @click="goTo(i)" role="tab"
                :aria-selected="i === active" :aria-label="`Show ${p.title}`"
                class="relative h-2 rounded-full overflow-hidden transition-all duration-500"
                :class="i === active ? 'w-10 bg-gray-300 dark:bg-white/15' : 'w-2 bg-gray-300 dark:bg-white/20 hover:bg-gray-400 dark:hover:bg-white/40'">
          <span v-if="i === active" :key="`${active}-${tick}`" class="dot-progress absolute inset-y-0 left-0 rounded-full"
                :class="{ 'is-paused': paused || reducedMotion }"
                :style="{ background: `linear-gradient(90deg, ${p.colors[0]}, ${p.colors[1]})`, animationDuration: `${AUTOPLAY_MS}ms` }"></span>
        </button>
      </div>
      <p class="mt-3 text-center text-xs text-gray-400 dark:text-gray-500">
        <span class="hidden sm:inline">Use ← → or click a card</span><span class="sm:hidden">Swipe to see more</span>
      </p>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { projects } from '../data/projects'

const imageUrl = (file) => `${import.meta.env.BASE_URL}projects/${file}`
const host = (url) => { try { return new URL(url).host } catch { return url } }

// ---- Filter by tag ----
const filter = ref('All')
const filters = computed(() => ['All', ...new Set(projects.flatMap((p) => p.tags))])
const countFor = (tag) => (tag === 'All' ? projects.length : projects.filter((p) => p.tags.includes(tag)).length)
const visible = computed(() => (filter.value === 'All' ? projects : projects.filter((p) => p.tags.includes(filter.value))))
function setFilter(tag) {
  filter.value = tag
  active.value = 0
}

// ---- Carousel ----
const AUTOPLAY_MS = 5000
const active = ref(0)
const paused = ref(false)
const tick = ref(0) // restarts the dot progress animation
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Shortest circular distance from the active slide: …, -2, -1, 0, +1, +2, …
function offset(i) {
  const n = visible.value.length
  let d = i - active.value
  if (d > n / 2) d -= n
  if (d < -n / 2) d += n
  return d
}

// Position each slide: centre card big and "lifted", neighbours smaller, tilted and dimmed
function slideStyle(i, p) {
  const d = offset(i)
  const abs = Math.abs(d)
  const base = { '--c1': p.colors[0], '--c2': p.colors[1] }
  if (abs > 1) {
    return { ...base, transform: `translateX(${Math.sign(d) * 120}%) scale(0.6)`, opacity: 0, zIndex: 0, pointerEvents: 'none' }
  }
  if (abs === 1) {
    return { ...base, transform: `translateX(${d * 66}%) translateZ(-180px) rotateY(${-d * 22}deg) scale(0.82)`, opacity: 0.55, zIndex: 10, filter: 'saturate(0.7)' }
  }
  return { ...base, transform: 'translateX(0) translateZ(0) rotateY(0) scale(1) translateY(-6px)', opacity: 1, zIndex: 30 }
}

function goTo(i) {
  const n = visible.value.length
  active.value = ((i % n) + n) % n
  tick.value++
}
const next = () => goTo(active.value + 1)
const prev = () => goTo(active.value - 1)

// Autoplay: move on every AUTOPLAY_MS unless hovered/focused, off-screen or reduced motion
const stage = ref(null)
let timer = null
let onScreen = false
function schedule() {
  clearTimeout(timer)
  if (reducedMotion || paused.value || !onScreen || visible.value.length < 2) return
  timer = setTimeout(next, AUTOPLAY_MS)
}
watch([active, paused, tick, visible], schedule)

let io
onMounted(() => {
  io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; if (onScreen) tick.value++; else clearTimeout(timer) }, { threshold: 0.3 })
  if (stage.value) io.observe(stage.value)
})
onUnmounted(() => { clearTimeout(timer); io?.disconnect() })

// Swipe / drag
const dragStartX = ref(null)
function onPointerDown(e) { dragStartX.value = e.clientX }
function onPointerUp(e) {
  if (dragStartX.value === null) return
  const dx = e.clientX - dragStartX.value
  dragStartX.value = null
  if (Math.abs(dx) > 50) (dx < 0 ? next : prev)()
}
</script>

<style scoped>
/* Let horizontal swipes reach the carousel (vertical swipes still scroll the page) */
.carousel { touch-action: pan-y; }
.carousel a, .carousel img { -webkit-user-drag: none; user-select: none; }

.slide {
  transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s ease, filter 0.6s ease;
  transform-style: preserve-3d;
  will-change: transform, opacity;
}
.slide .glow { opacity: 0; }
.slide.is-active .glow { opacity: 0.35; }
.slide.is-active > .card-border { box-shadow: 0 30px 60px -20px rgb(0 0 0 / 0.35); }
.slide:not(.is-active):hover { opacity: 0.8 !important; }

.live-btn { background: linear-gradient(135deg, var(--c1), var(--c2)); }

.nav-btn {
  width: 2.75rem; height: 2.75rem;
  display: flex; align-items: center; justify-content: center;
  border-radius: 9999px;
  background: rgb(255 255 255 / 0.9);
  color: #111827;
  border: 1px solid rgb(0 0 0 / 0.08);
  box-shadow: 0 10px 25px -10px rgb(0 0 0 / 0.3);
  backdrop-filter: blur(8px);
  transition: transform 0.2s, background 0.2s;
}
.nav-btn:hover { scale: 1.08; }
:global(.dark) .nav-btn { background: rgb(30 41 59 / 0.9); color: #f1f5f9; border-color: rgb(255 255 255 / 0.1); }

@keyframes dot-fill { from { width: 0; } to { width: 100%; } }
.dot-progress { animation: dot-fill linear forwards; }
.dot-progress.is-paused { animation-play-state: paused; }

@media (prefers-reduced-motion: reduce) {
  .slide { transition: opacity 0.2s; }
  .dot-progress { animation: none; width: 100%; }
}
</style>
