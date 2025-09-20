export default function createElement<K extends keyof HTMLElementTagNameMap>(
    tipo: K,
    atributeType: Record<string, string>,
    clase?: string,
    contenido?: void | string | HTMLElement | DocumentFragment | Promise<string>,
): HTMLElementTagNameMap[K] {
    const element = document.createElement(tipo);

    for (const [clave, valor] of Object.entries(atributeType)) {
        element.setAttribute(clave, valor);
    }

    if (clase) element.className = clase;

    if (typeof contenido === "string") {
        element.textContent = contenido;
    } else if (
        contenido instanceof HTMLElement ||
        contenido instanceof DocumentFragment
    ) {
        element.appendChild(contenido);
    }

    return element;
}