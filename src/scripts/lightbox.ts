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
  const layers = [
    ...dialog.querySelectorAll<HTMLImageElement>("[data-lightbox-image]"),
  ];
  const frame = part("frame");
  const lens = part("lens");
  const backdrop = part("backdrop");
  const category = part("category");
  const title = part("title");
  const count = part("index-label");
  const stage = part("stage");
  const segments = [
    ...dialog.querySelectorAll<HTMLElement>("[data-lightbox-go]"),
  ];

  if (
    layers.length < 2 ||
    !frame ||
    !lens ||
    !backdrop ||
    !category ||
    !title ||
    !count ||
    !stage
  ) {
    return;
  }

  let current = 0;
  let opener: HTMLElement | null = null;
  let touchStart = 0;

  const SWITCH_MS = 180;
  let pending = 0;
  let front = 0;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

  const photoAt = (index: number) =>
    triggers[(index + triggers.length) % triggers.length];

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

  // Textos, contador, fondo y lupa de la foto `index`.
  const fill = (index: number) => {
    current = (index + triggers.length) % triggers.length;

    const trigger = photoAt(current);

    if (!trigger) {
      return;
    }

    backdrop.style.backgroundImage = `url("${trigger.href}")`;
    lens.style.backgroundImage = `url("${trigger.href}")`;
    category.textContent = trigger.dataset.category ?? "";
    title.textContent = trigger.dataset.title ?? "";
    count.textContent = String(current + 1).padStart(2, "0");
    segments.forEach((segment, position) =>
      segment.setAttribute("aria-current", String(position === current)),
    );

    // Deja listas las vecinas para el próximo cambio.
    [current - 1, current + 1].forEach((neighbour) => {
      void preload(photoAt(neighbour)?.href);
    });
  };

  // Carga la foto en la capa de atrás y devuelve esa capa ya decodificada.
  const load = async (layer: HTMLImageElement, index: number) => {
    const trigger = photoAt(index);

    if (!trigger) {
      return;
    }

    layer.src = trigger.href;
    layer.alt = trigger.querySelector("img")?.alt ?? "";
    await layer.decode().catch(() => undefined);
  };

  // Primera foto: entrada escalonada.
  const open = async (index: number) => {
    const token = ++pending;
    front = 0;
    layers.forEach((layer, position) => {
      layer.classList.toggle("is-active", position === 0);
    });
    await load(layers[0] as HTMLImageElement, index);

    if (token !== pending) {
      return;
    }

    fill(index);
    stage.classList.remove("is-switching", "is-changing", "is-entering");
    void stage.offsetWidth;
    stage.classList.add("is-entering");
  };

  // Cambio: la foto actual no se toca hasta que la nueva está lista; después
  // las dos capas se funden. Solo los textos se desvanecen y reaparecen.
  const show = async (index: number) => {
    if (!dialog.open || calm.matches) {
      await open(index);
      return;
    }

    const token = ++pending;
    const incoming = layers[1 - front] as HTMLImageElement;
    const outgoing = layers[front] as HTMLImageElement;

    stage.classList.remove("is-entering", "is-changing");
    stage.classList.add("is-switching");

    await Promise.all([
      load(incoming, (index + triggers.length) % triggers.length),
      new Promise((resolve) => window.setTimeout(resolve, SWITCH_MS)),
    ]);

    if (token !== pending) {
      return;
    }

    fill(index);
    incoming.classList.add("is-active");
    outgoing.classList.remove("is-active");
    front = 1 - front;
    stage.classList.remove("is-switching");
    stage.classList.add("is-changing");
  };

  triggers.forEach((trigger, index) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      opener = trigger;
      dialog.showModal();
      void open(index);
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

  // Lupa: solo con puntero fino; el CSS la muestra únicamente con hover y la
  // lupa reemplaza al cursor. La foto llena el marco con `object-fit: cover`.
  frame.addEventListener("pointermove", (event) => {
    const image = layers[front];

    if (event.pointerType !== "mouse" || !image?.naturalWidth) {
      return;
    }

    const box = frame.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    const scale = Math.max(
      box.width / image.naturalWidth,
      box.height / image.naturalHeight,
    );
    const shownWidth = image.naturalWidth * scale;
    const shownHeight = image.naturalHeight * scale;
    const offsetX = (box.width - shownWidth) / 2;
    const offsetY = (box.height - shownHeight) / 2;
    const size = lens.offsetWidth;

    lens.style.left = `${x}px`;
    lens.style.top = `${y}px`;
    lens.style.backgroundSize = `${shownWidth * LENS_ZOOM}px ${shownHeight * LENS_ZOOM}px`;
    lens.style.backgroundPosition = `${size / 2 - (x - offsetX) * LENS_ZOOM}px ${size / 2 - (y - offsetY) * LENS_ZOOM}px`;
  });

  dialog.addEventListener("close", () => {
    pending += 1;
    layers.forEach((layer) => layer.removeAttribute("src"));
    opener?.focus();
  });
}
