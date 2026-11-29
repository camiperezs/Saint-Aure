const LENS_ZOOM = 2.4;

export function initLightbox(root: HTMLElement): void {
  const dialog = root.querySelector<HTMLDialogElement>("[data-lightbox]");
  const triggers = [
    ...root.querySelectorAll<HTMLAnchorElement>("[data-lightbox-index]"),
  ];

  if (!dialog || triggers.length === 0) {
    return;
  }

  const part = <T extends HTMLElement>(name: string) =>
    dialog.querySelector<T>(`[data-lightbox-${name}]`);
  const image = part<HTMLImageElement>("image");
  const lens = part("lens");
  const backdrop = part("backdrop");
  const category = part("category");
  const title = part("title");
  const count = part("index-label");
  const stage = part("stage");
  const segments = [
    ...dialog.querySelectorAll<HTMLElement>("[data-lightbox-go]"),
  ];

  if (!image || !lens || !backdrop || !category || !title || !count || !stage) {
    return;
  }

  let current = 0;
  let opener: HTMLElement | null = null;
  let touchStart = 0;

  const SWITCH_MS = 160;
  let pending = 0;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

  const render = (index: number, switching: boolean) => {
    current = (index + triggers.length) % triggers.length;

    const trigger = triggers[current];
    const thumbnail = trigger?.querySelector("img");

    if (!trigger || !thumbnail) {
      return;
    }

    image.src = trigger.href;
    image.alt = thumbnail.alt;
    backdrop.style.backgroundImage = `url("${trigger.href}")`;
    lens.style.backgroundImage = `url("${trigger.href}")`;
    category.textContent = trigger.dataset.category ?? "";
    title.textContent = trigger.dataset.title ?? "";
    count.textContent = String(current + 1).padStart(2, "0");
    segments.forEach((segment, position) =>
      segment.setAttribute("aria-current", String(position === current)),
    );

    // Espera a que la foto esté lista para que no aparezca de golpe.
    const enter = () => {
      stage.classList.remove("is-switching", "is-entering");
      void stage.offsetWidth;
      stage.classList.toggle("is-changing", switching);
      stage.classList.add("is-entering");
    };

    image.decode().then(enter, enter);

    // Deja listas las fotos vecinas para el próximo cambio.
    [current - 1, current + 1].forEach(
      (neighbour) =>
        void preload(
          triggers[(neighbour + triggers.length) % triggers.length]?.href,
        ),
    );
  };

  const preload = (href?: string) =>
    new Promise<void>((resolve) => {
      if (!href) {
        resolve();
        return;
      }

      const photo = new Image();
      photo.src = href;
      photo.decode().then(
        () => resolve(),
        () => resolve(),
      );
    });

  // Primera foto: entrada escalonada. Cambios: la actual se desvanece y la
  // nueva aparece con un fundido suave.
  const show = (index: number) => {
    const token = ++pending;

    if (!dialog.open || calm.matches) {
      render(index, false);
      return;
    }

    const target = triggers[(index + triggers.length) % triggers.length];

    // La foto nueva se descarga antes de tocar la actual: así nunca queda el
    // marco vacío esperando la imagen.
    const ready = preload(target?.href);
    const faded = new Promise((resolve) =>
      window.setTimeout(resolve, SWITCH_MS),
    );

    stage.classList.remove("is-entering");
    stage.classList.add("is-switching");
    void Promise.all([ready, faded]).then(() => {
      if (token === pending) {
        render(index, true);
      }
    });
  };

  triggers.forEach((trigger, index) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      opener = trigger;
      show(index);
      dialog.showModal();
    });
  });

  part("close")?.addEventListener("click", () => dialog.close());
  part("prev")?.addEventListener("click", () => show(current - 1));
  part("next")?.addEventListener("click", () => show(current + 1));
  segments.forEach((segment, index) =>
    segment.addEventListener("click", () => show(index)),
  );

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      show(current - 1);
    } else if (event.key === "ArrowRight") {
      show(current + 1);
    }
  });

  // Un clic fuera de la foto y de la información cierra la ampliación.
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog || event.target === stage) {
      dialog.close();
    }
  });

  dialog.addEventListener(
    "touchstart",
    (event) => {
      touchStart = event.touches[0]?.clientX ?? 0;
    },
    { passive: true },
  );
  dialog.addEventListener(
    "touchend",
    (event) => {
      const delta = (event.changedTouches[0]?.clientX ?? 0) - touchStart;

      if (Math.abs(delta) > 50) {
        show(current + (delta < 0 ? 1 : -1));
      }
    },
    { passive: true },
  );

  // Lupa: solo con puntero fino; el CSS la muestra únicamente con hover.
  image.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") {
      return;
    }

    const rect = image.getBoundingClientRect();
    const frame = image.parentElement?.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const size = lens.offsetWidth;

    if (!frame) {
      return;
    }

    lens.style.left = `${rect.left - frame.left + x}px`;
    lens.style.top = `${rect.top - frame.top + y}px`;
    lens.style.backgroundSize = `${rect.width * LENS_ZOOM}px ${rect.height * LENS_ZOOM}px`;
    lens.style.backgroundPosition = `${size / 2 - x * LENS_ZOOM}px ${size / 2 - y * LENS_ZOOM}px`;
  });

  dialog.addEventListener("close", () => {
    image.removeAttribute("src");
    opener?.focus();
  });
}
