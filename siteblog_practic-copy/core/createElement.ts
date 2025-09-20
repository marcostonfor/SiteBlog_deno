type Contenido =
  | string
  | HTMLElement
  | DocumentFragment
  | Promise<string>
  | (() => string | HTMLElement | DocumentFragment | Promise<string>);


type ContenidoParam = Contenido | Contenido[];



export default function createElement<K extends keyof HTMLElementTagNameMap>(
    tipo: K,
    atributeType: Record<string, string>,
    clase?: string,
    contenido?: ContenidoParam,
): HTMLElementTagNameMap[K] {
    const element = document.createElement(tipo);

    for (const [clave, valor] of Object.entries(atributeType)) {
        element.setAttribute(clave, valor);
    }

    if (clase) element.className = clase;

    const contenidos = Array.isArray(contenido) ? contenido : [contenido];
    for (const item of contenidos.filter((x): x is Contenido => x !== undefined))  {
    procesar(item).then((resuelto) => {
      if (typeof resuelto === "string") {
        element.appendChild(document.createTextNode(resuelto));
      } else if (resuelto instanceof HTMLElement || resuelto instanceof DocumentFragment) {
        element.appendChild(resuelto);
      }
    });
  }

  async function procesar(item: Contenido): Promise<string | HTMLElement | DocumentFragment> {
  if (typeof item === "function") {
    return await procesar(item());
  }
  if (item instanceof Promise) {
    return await item;
  }
  return item;
}

    return element;
}