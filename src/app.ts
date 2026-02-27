import { registerServiceWorker } from "./sw.ts";
import { createModal } from "./modal.ts";
import { renderApp } from "./ui.ts";

export function initApp(): void {
  registerServiceWorker();
  createModal(document.body);
  renderApp();
}
