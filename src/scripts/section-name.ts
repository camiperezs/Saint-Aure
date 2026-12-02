export function sectionName(element: Element): string {
  if (element.closest("[data-floating-whatsapp]")) {
    return "floating";
  }

  const section = element.closest("section");

  if (section) {
    return (
      section.id || (section.classList.contains("hero") ? "hero" : "other")
    );
  }

  if (element.closest("header")) {
    return "header";
  }

  if (element.closest("footer")) {
    return "footer";
  }

  return "other";
}
