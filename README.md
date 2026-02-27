# PWA IUDigital

PWA moderna. Basada en la práctica guía pero con stack actual: TypeScript, Tailwind v4.

## Stack

- **TypeScript**
- **Tailwind CSS v4**
- **Vite**
- **Axios**
- **Bun** (o npm)

## Requisitos

- Node 25 (`nvm use 25`)
- Bun

## Comandos

```bash
nvm use 25
bun install
bun run dev      # Desarrollo en http://localhost:5173
bun run build    # Build de producción
bun run preview  # Vista previa del build
```

## Funcionalidades

- ✅ Service Worker para funcionar offline
- ✅ manifest.json (IUDigitalApp)
- ✅ Iconos PWA (generados desde SVG)
- ✅ Nav tabs (Active, Link, Another link, Disabled)
- ✅ Dropdown menu
- ✅ Botón Primary
- ✅ Modal custom (sin librerías)
- ✅ Uso de axios para cargar datos

## Probar offline

1. Ejecuta `bun run dev` o `bun run preview`
2. Abre la app en el navegador
3. DevTools → Application → Service Worker
4. DevTools → Network → Offline
5. Recarga: la app sigue funcionando
