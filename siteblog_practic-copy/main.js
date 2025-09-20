// core/createElement.ts
function createElement(tipo, atributeType, clase, contenido) {
  const element = document.createElement(tipo);
  for (const [clave, valor] of Object.entries(atributeType)) {
    element.setAttribute(clave, valor);
  }
  if (clase) element.className = clase;
  const contenidos = Array.isArray(contenido) ? contenido : [
    contenido
  ];
  for (const item of contenidos.filter((x) => x !== void 0)) {
    procesar(item).then((resuelto) => {
      if (typeof resuelto === "string") {
        element.appendChild(document.createTextNode(resuelto));
      } else if (resuelto instanceof HTMLElement || resuelto instanceof DocumentFragment) {
        element.appendChild(resuelto);
      }
    });
  }
  async function procesar(item) {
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

// scripts/fragments/partials/headings.ts
var heading01 = document.createDocumentFragment();
heading01.appendChild(createElement("em", {}, "", "Terminal Time!\xA1"));
heading01.appendChild(createElement("img", {
  src: "/public/img/osito.jpg",
  alt: "logo site"
}, "", ""));

// scripts/fragments/partials/helpers/subtitlesHeader.ts
var paragrafSubtitle = document.getElementById("subtitlesParagraf");
var h3inparagraf = document.createDocumentFragment();
h3inparagraf.appendChild(createElement("h3", {}, "", "PRACTIC: SiteBlog!\xA1"));

// scripts/fragments/partials/headerContentSection.ts
var headerUno = document.createDocumentFragment();
headerUno.appendChild(createElement("p", {
  id: "subtitlesParagraf"
}, "headerParagraf", [
  h3inparagraf,
  "Soy un parrafo de prueba."
]));
headerUno.appendChild(createElement("p", {
  id: "contextParagraf"
}, "headerParagraf", "Soy un segundo parrafo de prueba."));
var section = document.createDocumentFragment();
section.appendChild(createElement("article", {}, "headerUno", headerUno));

// scripts/fragments/partials/header.ts
var headerContent = document.createDocumentFragment();
headerContent.appendChild(createElement("h1", {}, "", heading01));
headerContent.appendChild(createElement("section", {
  id: "headerContent"
}, "", section));

// scripts/fragments/body.ts
var pageBody = document.createDocumentFragment();
pageBody.appendChild(createElement("header", {}, "header", headerContent));
pageBody.appendChild(createElement("main", {
  id: "preview"
}, "main", ""));
pageBody.appendChild(createElement("footer", {}, "footer", ""));
var body_default = pageBody;

// scripts/pageComposition.ts
var fullContainer = createElement("div", {
  id: "container"
}, "container-full", body_default);

// main.ts
document.body.appendChild(fullContainer);
// core/createElement.ts
function createElement(tipo, atributeType, clase, contenido) {
  const element = document.createElement(tipo);
  for (const [clave, valor] of Object.entries(atributeType)) {
    element.setAttribute(clave, valor);
  }
  if (clase) element.className = clase;
  const contenidos = Array.isArray(contenido) ? contenido : [
    contenido
  ];
  for (const item of contenidos.filter((x) => x !== void 0)) {
    procesar(item).then((resuelto) => {
      if (typeof resuelto === "string") {
        element.appendChild(document.createTextNode(resuelto));
      } else if (resuelto instanceof HTMLElement || resuelto instanceof DocumentFragment) {
        element.appendChild(resuelto);
      }
    });
  }
  async function procesar(item) {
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

// scripts/fragments/partials/headings.ts
var heading01 = document.createDocumentFragment();
heading01.appendChild(createElement("em", {}, "", "Terminal Time!\xA1"));
heading01.appendChild(createElement("img", {
  src: "/public/img/osito.jpg",
  alt: "logo site"
}, "", ""));

// scripts/fragments/partials/helpers/subtitlesHeader.ts
var paragrafSubtitle = document.getElementById("subtitlesParagraf");
var h3inparagraf = document.createDocumentFragment();
h3inparagraf.appendChild(createElement("h3", {}, "", "PRACTIC: SiteBlog!\xA1"));

// scripts/fragments/partials/headerContentSection.ts
var headerUno = document.createDocumentFragment();
headerUno.appendChild(createElement("p", {
  id: "subtitlesParagraf"
}, "headerParagraf", [
  h3inparagraf,
  "Soy un parrafo de prueba."
]));
headerUno.appendChild(createElement("p", {
  id: "contextParagraf"
}, "headerParagraf", "Soy un segundo parrafo de prueba."));
var section = document.createDocumentFragment();
section.appendChild(createElement("article", {}, "headerUno", headerUno));

// scripts/fragments/partials/header.ts
var headerContent = document.createDocumentFragment();
headerContent.appendChild(createElement("h1", {}, "", heading01));
headerContent.appendChild(createElement("section", {
  id: "headerContent"
}, "", section));

// scripts/fragments/body.ts
var pageBody = document.createDocumentFragment();
pageBody.appendChild(createElement("header", {}, "header", headerContent));
pageBody.appendChild(createElement("main", {
  id: "preview"
}, "main", ""));
pageBody.appendChild(createElement("footer", {}, "footer", ""));
var body_default = pageBody;

// scripts/pageComposition.ts
var fullContainer = createElement("div", {
  id: "container"
}, "container-full", body_default);

// main.ts
document.body.appendChild(fullContainer);
// core/createElement.ts
function createElement(tipo, atributeType, clase, contenido) {
  const element = document.createElement(tipo);
  for (const [clave, valor] of Object.entries(atributeType)) {
    element.setAttribute(clave, valor);
  }
  if (clase) element.className = clase;
  const contenidos = Array.isArray(contenido) ? contenido : [
    contenido
  ];
  for (const item of contenidos.filter((x) => x !== void 0)) {
    procesar(item).then((resuelto) => {
      if (typeof resuelto === "string") {
        element.appendChild(document.createTextNode(resuelto));
      } else if (resuelto instanceof HTMLElement || resuelto instanceof DocumentFragment) {
        element.appendChild(resuelto);
      }
    });
  }
  async function procesar(item) {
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

// scripts/fragments/partials/headings.ts
var heading01 = document.createDocumentFragment();
heading01.appendChild(createElement("em", {}, "", "Terminal Time!\xA1"));
heading01.appendChild(createElement("img", {
  src: "/public/img/osito.jpg",
  alt: "logo site"
}, "", ""));

// scripts/fragments/partials/helpers/subtitlesHeader.ts
var paragrafSubtitle = document.getElementById("subtitlesParagraf");
var h3inparagraf = document.createDocumentFragment();
h3inparagraf.appendChild(createElement("h3", {}, "", "PRACTIC: SiteBlog!\xA1"));

// scripts/fragments/partials/headerContentSection.ts
var headerUno = document.createDocumentFragment();
headerUno.appendChild(createElement("p", {
  id: "subtitlesParagraf"
}, "headerParagraf", [
  h3inparagraf,
  "Soy un parrafo de prueba."
]));
headerUno.appendChild(createElement("p", {
  id: "contextParagraf"
}, "headerParagraf", "Soy un segundo parrafo de prueba."));
var section = document.createDocumentFragment();
section.appendChild(createElement("article", {}, "headerUno", headerUno));

// scripts/fragments/partials/header.ts
var headerContent = document.createDocumentFragment();
headerContent.appendChild(createElement("h1", {}, "", heading01));
headerContent.appendChild(createElement("section", {
  id: "headerContent"
}, "", section));

// scripts/fragments/body.ts
var pageBody = document.createDocumentFragment();
pageBody.appendChild(createElement("header", {}, "header", headerContent));
pageBody.appendChild(createElement("main", {
  id: "preview"
}, "main", ""));
pageBody.appendChild(createElement("footer", {}, "footer", ""));
var body_default = pageBody;

// scripts/pageComposition.ts
var fullContainer = createElement("div", {
  id: "container"
}, "container-full", body_default);

// main.ts
document.body.appendChild(fullContainer);
// core/createElement.ts
function createElement(tipo, atributeType, clase, contenido) {
  const element = document.createElement(tipo);
  for (const [clave, valor] of Object.entries(atributeType)) {
    element.setAttribute(clave, valor);
  }
  if (clase) element.className = clase;
  const contenidos = Array.isArray(contenido) ? contenido : [
    contenido
  ];
  for (const item of contenidos.filter((x) => x !== void 0)) {
    procesar(item).then((resuelto) => {
      if (typeof resuelto === "string") {
        element.appendChild(document.createTextNode(resuelto));
      } else if (resuelto instanceof HTMLElement || resuelto instanceof DocumentFragment) {
        element.appendChild(resuelto);
      }
    });
  }
  async function procesar(item) {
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

// scripts/fragments/partials/headings.ts
var heading01 = document.createDocumentFragment();
heading01.appendChild(createElement("em", {}, "", "Terminal Time!\xA1"));
heading01.appendChild(createElement("img", {
  src: "/public/img/osito.jpg",
  alt: "logo site"
}, "", ""));

// scripts/fragments/partials/helpers/subtitlesHeader.ts
var h3inparagraf = document.createDocumentFragment();
h3inparagraf.appendChild(createElement("h3", {}, "", "PRACTIC: SiteBlog!\xA1"));

// scripts/fragments/partials/headerContentSection.ts
var headerUno = document.createDocumentFragment();
headerUno.appendChild(createElement("p", {
  id: "subtitlesParagraf"
}, "headerParagraf", [
  h3inparagraf,
  "Soy un parrafo de prueba."
]));
headerUno.appendChild(createElement("p", {
  id: "contextParagraf"
}, "headerParagraf", "Soy un segundo parrafo de prueba."));
var section = document.createDocumentFragment();
section.appendChild(createElement("article", {}, "headerUno", headerUno));

// scripts/fragments/partials/header.ts
var headerContent = document.createDocumentFragment();
headerContent.appendChild(createElement("h1", {}, "", heading01));
headerContent.appendChild(createElement("section", {
  id: "headerContent"
}, "", section));

// scripts/fragments/body.ts
var pageBody = document.createDocumentFragment();
pageBody.appendChild(createElement("header", {}, "header", headerContent));
pageBody.appendChild(createElement("main", {
  id: "preview"
}, "main", ""));
pageBody.appendChild(createElement("footer", {}, "footer", ""));
var body_default = pageBody;

// scripts/pageComposition.ts
var fullContainer = createElement("div", {
  id: "container"
}, "container-full", body_default);

// main.ts
document.body.appendChild(fullContainer);
// core/createElement.ts
function createElement(tipo, atributeType, clase, contenido) {
  const element = document.createElement(tipo);
  for (const [clave, valor] of Object.entries(atributeType)) {
    element.setAttribute(clave, valor);
  }
  if (clase) element.className = clase;
  const contenidos = Array.isArray(contenido) ? contenido : [
    contenido
  ];
  for (const item of contenidos.filter((x) => x !== void 0)) {
    procesar(item).then((resuelto) => {
      if (typeof resuelto === "string") {
        element.appendChild(document.createTextNode(resuelto));
      } else if (resuelto instanceof HTMLElement || resuelto instanceof DocumentFragment) {
        element.appendChild(resuelto);
      }
    });
  }
  async function procesar(item) {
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

// scripts/fragments/partials/headings.ts
var heading01 = document.createDocumentFragment();
heading01.appendChild(createElement("em", {}, "", "Terminal Time!\xA1"));
heading01.appendChild(createElement("img", {
  src: "/public/img/osito.jpg",
  alt: "logo site"
}, "", ""));

// scripts/fragments/partials/helpers/subtitlesHeader.ts
var h3inparagraf = document.createDocumentFragment();
h3inparagraf.appendChild(createElement("h3", {}, "", "PRACTIC: SiteBlog!\xA1"));

// scripts/fragments/partials/headerContentSection.ts
var headerUno = document.createDocumentFragment();
headerUno.appendChild(createElement("p", {
  id: "subtitlesParagraf"
}, "headerParagraf", [
  h3inparagraf,
  "Soy un parrafo de prueba."
]));
headerUno.appendChild(createElement("p", {
  id: "contextParagraf"
}, "headerParagraf", "Soy un segundo parrafo de prueba."));
var section = document.createDocumentFragment();
section.appendChild(createElement("article", {}, "headerUno", headerUno));

// scripts/fragments/partials/header.ts
var headerContent = document.createDocumentFragment();
headerContent.appendChild(createElement("h1", {}, "", heading01));
headerContent.appendChild(createElement("section", {
  id: "headerContent"
}, "", section));

// scripts/fragments/body.ts
var pageBody = document.createDocumentFragment();
pageBody.appendChild(createElement("header", {}, "header", headerContent));
pageBody.appendChild(createElement("main", {
  id: "preview"
}, "main", ""));
pageBody.appendChild(createElement("footer", {}, "footer", ""));
var body_default = pageBody;

// scripts/pageComposition.ts
var fullContainer = createElement("div", {
  id: "container"
}, "container-full", body_default);

// main.ts
document.body.appendChild(fullContainer);
