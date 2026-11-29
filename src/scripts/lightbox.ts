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
  let shown = 0;
  let busy = false;
  let opener: HTMLElement | null = null;
  let touchStart = 0;

  let pending = 0;
  let front = 0;
  const FADE_MS = 750;
  const TEXT_OUT_MS = 280;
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
    const position = (index + triggers.length) % triggers.length;
    const trigger = photoAt(position);

    if (!trigger) {
      return;
    }

    backdrop.style.backgroundImage = `url("${trigger.href}")`;
    lens.style.backgroundImage = `url("${trigger.href}")`;
    category.textContent = trigger.dataset.category ?? "";
    title.textContent = trigger.dataset.title ?? "";
    count.textContent = String(position + 1).padStart(2, "0");
    segments.forEach((segment, at) =>
      segment.setAttribute("aria-current", String(at === position)),
    );

    // Deja listas las vecinas para el próximo cambio.
    [position - 1, position + 1].forEach((neighbour) => {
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
    busy = false;
    front = 0;
    layers.forEach((layer, position) => {
      layer.classList.remove("is-leaving");
      layer.classList.toggle("is-active", position === 0);
    });
    await load(layers[0] as HTMLImageElement, index);

    if (token !== pending) {
      return;
    }

    current = (index + triggers.length) % triggers.length;
    shown = current;
    fill(index);
    stage.classList.remove("is-text-out", "is-entering");
    void stage.offsetWidth;
    stage.classList.add("is-entering");
  };

  // Cambio: la foto actual no se toca hasta que la nueva está lista; después
  // la nueva se funde por encima y la anterior queda opaca debajo hasta que
  // termina, así nunca se transparenta el fondo. Los textos viejos salen rápido
  // y los nuevos entran suave a la vez, sin superponerse.
  // Si llegan clics mientras dura el cambio, se junta el último pedido y se
  // hace cuando termina: nada se corta a la mitad.
  const show = async (index: number) => {
    const target = (index + triggers.length) % triggers.length;

    if (!dialog.open || calm.matches) {
      shown = target;
      await open(target);
      return;
    }

    current = target;

    if (busy) {
      return;
    }

    busy = true;
    const token = pending;
    const incoming = layers[1 - front] as HTMLImageElement;
    const outgoing = layers[front] as HTMLImageElement;

    await load(incoming, target);

    if (token !== pending) {
      busy = false;
      return;
    }

    shown = target;
    // El contador solo cambia de número, sin desvanecerse.
    count.textContent = String(target + 1).padStart(2, "0");
    stage.classList.remove("is-entering");
    stage.classList.add("is-text-out");
    window.setTimeout(() => {
      if (token === pending) {
        fill(target);
        stage.classList.remove("is-text-out");
      }
    }, TEXT_OUT_MS);

    incoming.classList.remove("is-leaving");
    incoming.classList.add("is-active");
    outgoing.classList.remove("is-active");
    outgoing.classList.add("is-leaving");
    front = 1 - front;

    window.setTimeout(() => {
      outgoing.classList.remove("is-leaving");
      busy = false;

      if (token === pending && current !== shown) {
        void show(current);
      }
    }, FADE_MS);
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
    busy = false;
    layers.forEach((layer) => layer.removeAttribute("src"));
    opener?.focus();
  });
}
