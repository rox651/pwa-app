export function registerServiceWorker(): void {
  if (!('serviceWorker' in navigator)) return

  if (location.protocol !== 'https:' && !location.hostname.includes('localhost')) {
    return
  }

  navigator.serviceWorker
    .register('/service-worker.js')
    .then(() => console.log('Service Worker Registered'))
    .catch((err) => console.log('ServiceWorker registration failed:', err))
}
