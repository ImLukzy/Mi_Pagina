/** Botones que copian texto (Riot ID, Discord, mensajes a la tienda) y el aviso que lo confirma. */

const aviso = document.getElementById('aviso');
let temporizador: number | undefined;

export function avisar(mensaje: string): void {
  if (!aviso) return;
  aviso.textContent = mensaje;
  aviso.dataset.visible = '';
  window.clearTimeout(temporizador);
  temporizador = window.setTimeout(() => {
    delete aviso.dataset.visible;
  }, 2600);
}

async function copiar(texto: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    return false;
  }
}

document.addEventListener('click', async (evento) => {
  const objetivo = evento.target;
  if (!(objetivo instanceof Element)) return;
  const boton = objetivo.closest<HTMLElement>('[data-copiar]');
  if (!boton) return;
  const texto = boton.dataset.copiar ?? '';
  const ok = await copiar(texto);
  avisar(
    ok
      ? (boton.dataset.copiado ?? 'Copiado')
      : `No se pudo copiar. Selecciónalo: ${texto}`,
  );
});
