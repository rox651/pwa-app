import { openModal } from './modal'
import axios from 'axios'

type TabId = 'active' | 'link' | 'another' | 'disabled'

export function renderApp(): void {
  const app = document.querySelector<HTMLDivElement>('#app')
  if (!app) return

  let activeTab: TabId = 'active'
  let dropdownOpen = false

  const setActiveTab = (id: TabId): void => {
    if (id === 'disabled') return
    activeTab = id
    updateTabs()
  }

  const updateTabs = (): void => {
    const tabs = app.querySelectorAll('[data-tab]')
    tabs.forEach((tab) => {
      const id = tab.getAttribute('data-tab') as TabId
      tab.classList.toggle('border-b-2', id === activeTab)
      tab.classList.toggle('border-[#9a1515]', id === activeTab)
      tab.classList.toggle('text-[#9a1515]', id === activeTab)
      tab.classList.toggle('opacity-50', id === 'disabled')
      tab.classList.toggle('cursor-not-allowed', id === 'disabled')
      tab.classList.toggle('cursor-pointer', id !== 'disabled')
    })
  }

  const toggleDropdown = (): void => {
    dropdownOpen = !dropdownOpen
    const menu = app.querySelector('#dropdown-menu')
    menu?.classList.toggle('hidden', !dropdownOpen)
  }

  const closeDropdown = (): void => {
    dropdownOpen = false
    app.querySelector('#dropdown-menu')?.classList.add('hidden')
  }

  app.innerHTML = `
    <div class="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <div id="app-container" class="container mx-auto max-w-4xl p-4 md:p-6">
        <h1 class="text-2xl md:text-3xl font-bold text-[#9a1515] mb-6">Hola IUDigital</h1>

        <div class="flex flex-wrap items-center gap-4 mb-6">
          <div class="relative">
            <button
              id="dropdown-trigger"
              type="button"
              class="flex items-center justify-center w-10 h-10 rounded-full bg-[#9a1515] text-white hover:bg-[#7a1111] transition-colors"
              aria-haspopup="true"
              aria-expanded="false"
            >
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg>
            </button>
            <div id="dropdown-menu" class="hidden absolute left-0 top-12 mt-1 w-48 rounded-lg bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700 py-1 z-30">
              <button type="button" class="dropdown-item w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700">Action</button>
              <button type="button" class="dropdown-item w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700">Another action</button>
            </div>
          </div>

          <nav class="flex border-b border-gray-200 dark:border-gray-700">
            <button data-tab="active" class="px-4 py-2 font-medium">Active</button>
            <button data-tab="link" class="px-4 py-2 font-medium">Link</button>
            <button data-tab="another" class="px-4 py-2 font-medium">Another link</button>
            <button data-tab="disabled" class="px-4 py-2 font-medium">Disabled</button>
          </nav>

          <button
            id="primary-btn"
            type="button"
            class="px-4 py-2 rounded-lg bg-[#9a1515] text-white font-medium hover:bg-[#7a1111] transition-colors"
          >
            Primary
          </button>
        </div>

        <p class="text-gray-600 dark:text-gray-400">PWA IUDigital - Programación Dispositivos Móviles</p>
      </div>
    </div>
  `

  updateTabs()

  app.querySelectorAll('[data-tab]').forEach((tab) => {
    tab.addEventListener('click', () => setActiveTab(tab.getAttribute('data-tab') as TabId))
  })

  const trigger = app.querySelector('#dropdown-trigger')
  trigger?.addEventListener('click', (e) => {
    e.stopPropagation()
    toggleDropdown()
  })

  document.addEventListener('click', closeDropdown)

  const primaryBtn = app.querySelector('#primary-btn')
  primaryBtn?.addEventListener('click', () => {
    openModal('IUDigital', 'Bienvenido a la PWA de IUDigital. Esta aplicación funciona offline gracias al Service Worker.')
  })

  app.querySelectorAll('.dropdown-item').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation()
      const text = (e.target as HTMLElement).textContent ?? 'Acción'
      openModal('Menú', `Seleccionaste: ${text}`)
      closeDropdown()
    })
  })

  const fetchDataBtn = document.createElement('button')
  fetchDataBtn.type = 'button'
  fetchDataBtn.className = 'mt-4 px-4 py-2 rounded-lg bg-[#083c65] text-white font-medium hover:bg-[#062a4a] transition-colors'
  fetchDataBtn.textContent = 'Cargar datos (axios)'
  fetchDataBtn.addEventListener('click', async () => {
    try {
      const { data } = await axios.get<{ name: string; email: string }>(
        'https://jsonplaceholder.typicode.com/users/1'
      )
      openModal('Datos cargados', `${data.name}\n${data.email}`)
    } catch (err) {
      openModal('Error', 'No se pudo cargar. ¿Tienes conexión?')
    }
  })
  app.querySelector('#app-container')?.appendChild(fetchDataBtn)
}
