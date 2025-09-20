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

// scripts/partials/helpers/tagspecial.ts
function br() {
  const breakLine = createElement("br", {}, "", []);
  return breakLine;
}
var horizontalRule = createElement("hr", {}, "", []);
var dividerY = createElement("hr", {
  id: ""
}, "dividerY", []);
var dividerX = createElement("hr", {
  id: ""
}, "dividerX", []);

// scripts/partials/headings.ts
var heading01 = document.createDocumentFragment();
heading01.appendChild(createElement("em", {}, "", [
  "Terminal Time!\xA1",
  br(),
  "PRACTIC: SiteBlog"
]));
heading01.appendChild(createElement("img", {
  src: "/public/img/osito.jpg",
  alt: "logo site"
}, "", []));
var headerH2 = document.createDocumentFragment();
headerH2.appendChild(createElement("sup", {}, "", [
  "esto es\xA1",
  br(),
  "!chachi"
]));
headerH2.appendChild(createElement("span", {
  id: ""
}, "", [
  "Genera interfaces de usuario.",
  br(),
  "Maneja contenidos markdown\xA1!"
]));

// scripts/partials/header.ts
var headerUno = document.createDocumentFragment();
headerUno.appendChild(createElement("p", {
  id: "leftInheader"
}, "headerParagraf", [
  "Soy un parrafo de prueba."
]));
headerUno.appendChild(createElement("p", {
  id: "rightInheader"
}, "headerParagraf", [
  "Soy un segundo parrafo de prueba."
]));
var section = document.createDocumentFragment();
section.appendChild(createElement("h2", {
  id: ""
}, "", [
  headerH2
]));
section.appendChild(createElement("article", {}, "headerUno", headerUno));
var headerContent = document.createDocumentFragment();
headerContent.appendChild(createElement("h1", {}, "", heading01));
headerContent.appendChild(createElement("section", {
  id: "headerContent"
}, "", section));

// scripts/partials/helpers/menuLinks.ts
function aes(nombre, link) {
  const a = createElement("a", {
    href: link
  }, "linkmenu", [
    nombre
  ]);
  return a;
}
var home = aes("home", "/public/md/prueba.md");
var blog = aes("blog", "#");
function lis(enlace) {
  const li = createElement("li", {}, "", [
    enlace
  ]);
  return li;
}
function uls() {
  const ul = createElement("ul", {
    id: "menu_principal"
  }, "", [
    lis(home),
    lis(blog)
  ]);
  return ul;
}

// scripts/partials/navigation.ts
var nav = document.createDocumentFragment();
nav.appendChild(createElement("nav", {
  id: ""
}, "", [
  uls()
]));

// scripts/body.ts
var pageBody = document.createDocumentFragment();
pageBody.appendChild(createElement("header", {}, "header", headerContent));
pageBody.appendChild(createElement("main", {
  id: "preview"
}, "main", ""));
pageBody.appendChild(createElement("footer", {}, "footer", ""));
var menu = document.createDocumentFragment();
menu.appendChild(createElement("aside", {
  id: "navigation"
}, "", [
  nav
]));
var partialBody = document.createDocumentFragment();
partialBody.appendChild(createElement("section", {
  id: "bodyPartial"
}, "", [
  pageBody
]));
var container = createElement("div", {
  id: "container"
}, "container", [
  menu,
  partialBody
]);
var body_default = container;

// main.ts
document.body.appendChild(body_default);
