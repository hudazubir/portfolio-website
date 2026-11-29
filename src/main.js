import { createApp } from 'vue'
import { inject } from '@vercel/analytics'
import App from './App.vue'
import reveal from './directives/reveal'
import tilt from './directives/tilt'
import './style.css'

// Vercel Analytics: visitor stats in your Vercel dashboard (Project → Analytics).
// Only sends data on the deployed site; does nothing in local dev.
inject()

createApp(App).directive('reveal', reveal).directive('tilt', tilt).mount('#app')
