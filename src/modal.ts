let modalElement: HTMLDivElement | null = null;

export function createModal(container: HTMLElement): void {
  if (modalElement) return;

  modalElement = document.createElement("div");
  modalElement.id = "modal-root";
  modalElement.innerHTML = `
    <div id="modal-backdrop" class="fixed inset-0 bg-black/50 z-40 hidden" aria-hidden="true"></div>
    <div id="modal-content" class="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none" aria-hidden="true">
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full p-6 pointer-events-auto hidden" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <h2 id="modal-title" class="text-xl font-semibold text-gray-900 dark:text-white mb-4">Título</h2>
        <div id="modal-body" class="text-gray-600 dark:text-gray-300 mb-6"></div>
        <div class="flex justify-end gap-2">
          <button id="modal-close" type="button" class="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors">
            Cerrar
          </button>
        </div>
      </div>
    </div>
  `;

  container.appendChild(modalElement);

  const backdrop = modalElement.querySelector("#modal-backdrop") as HTMLElement;
  const content = modalElement.querySelector(
    "#modal-content > div",
  ) as HTMLElement;
  const closeBtn = modalElement.querySelector(
    "#modal-close",
  ) as HTMLButtonElement;

  const close = (): void => {
    backdrop?.classList.add("hidden");
    content?.classList.add("hidden");
    content?.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  backdrop?.addEventListener("click", close);
  closeBtn?.addEventListener("click", close);

  (window as unknown as { closeModal: () => void }).closeModal = close;
}

export function openModal(title: string, body: string | HTMLElement): void {
  const backdrop = document.querySelector("#modal-backdrop") as HTMLElement;
  const content = document.querySelector("#modal-content > div") as HTMLElement;
  const titleEl = document.querySelector("#modal-title") as HTMLElement;
  const bodyEl = document.querySelector("#modal-body") as HTMLElement;

  if (!backdrop || !content || !titleEl || !bodyEl) return;

  titleEl.textContent = title;
  if (typeof body === "string") {
    bodyEl.textContent = body;
  } else {
    bodyEl.innerHTML = "";
    bodyEl.appendChild(body);
  }

  backdrop.classList.remove("hidden");
  content.classList.remove("hidden");
  content.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
