// Función de scroll suave optimizada
export function smoothScrollTo(targetId: string, duration: number = 800): void {
  const targetElement = document.getElementById(targetId);
  if (!targetElement) return;

  // Usar scrollIntoView nativo que está optimizado por el navegador
  targetElement.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  });
}
