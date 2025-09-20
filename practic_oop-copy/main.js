// core/createElement.ts
var CreateElement = class {
  _element;
  _tipo;
  _atributs;
  _content;
  constructor(tipo, atributs, content) {
    this._tipo = tipo;
    this._atributs = atributs;
    this._content = content;
    this._element = document.createElement(this._tipo);
  }
  elements() {
    for (const [clave, valor] of Object.entries(this._atributs)) {
      this._element.setAttribute(clave, valor);
    }
    const contenidos = Array.isArray(this._content) ? this._content : [
      this._content
    ];
    for (const item of contenidos.filter((x) => x !== void 0)) {
      procesar(item).then((resuelto) => {
        if (typeof resuelto === "string") {
          this._element.appendChild(document.createTextNode(resuelto));
        } else if (resuelto instanceof HTMLElement || resuelto instanceof DocumentFragment) {
          this._element.appendChild(resuelto);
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
    const instanceSelf = !this._element ? this._element : this._element;
    return document.body.appendChild(instanceSelf);
  }
  getElement() {
    return this._element;
  }
  getTipo() {
    return this._tipo;
  }
  getAtributs() {
    return this._atributs;
  }
  getContent() {
    return this._content;
  }
  setElement(element) {
    this._element = element;
  }
  setTipo(tipo) {
    this._tipo = tipo;
  }
  setAtributs(atributs) {
    this._atributs = atributs;
  }
  setContent(content) {
    this._content = content;
  }
};

// core/components.ts
var Components = class {
  elements;
  tag;
  attributes;
  contents = null;
  component;
  constructor(opts) {
    this.tag = opts.tag;
    this.attributes = opts.attributes;
    this.contents = opts.contents ?? [
      this.tag
    ];
    this.component = new CreateElement(this.tag, this.attributes, this.contents);
    this.elements = this.component.getElement();
  }
  /* public addChild(child: Components<K>) {
          if (!Array.isArray(this.contents)) this.contents = [];
          (this.contents as Components<K>[]).push(child);
      }
  
      public removeChild(child: Components<K>) {
          if (!Array.isArray(this.contents)) return;
          (this.contents as Components<K>[]).filter(c => c !== child);
      } */
  build() {
    const buildingElement = this.component;
    return buildingElement?.elements();
  }
};
var _Heading = class extends Components {
  constructor() {
    super({
      tag: "h1",
      attributes: {
        id: "encabezado"
      },
      contents: [
        "Soy un encabezado de nivel 1!\xA1"
      ]
    });
  }
};
var Header = class extends Components {
  _encabezado01;
  constructor(encabezado = new _Heading()) {
    const insertarH1 = encabezado.build();
    if (!insertarH1) {
      throw new Error("No se ha podido insertar el encabezado h1!\xA1");
    }
    super({
      tag: "header",
      attributes: {
        id: "header"
      },
      contents: [
        insertarH1
      ]
    });
    this._encabezado01 = encabezado;
  }
};

// main.ts
var OfBody = class extends Components {
  _header;
  constructor(header = new Header()) {
    const insertarHeader = header.build();
    if (!insertarHeader) {
      throw new Error("Algo no va bien.");
    }
    super({
      tag: "div",
      attributes: {
        id: "container"
      },
      contents: [
        insertarHeader
      ]
    });
    this._header = header;
  }
};
function insertarBody() {
  const body = new OfBody();
  return body.build();
}
insertarBody();
// core/createElement.ts
var CreateElement = class {
  _element;
  _tipo;
  _atributs;
  _content;
  constructor(tipo, atributs, content) {
    this._tipo = tipo;
    this._atributs = atributs;
    this._content = content;
    this._element = document.createElement(this._tipo);
  }
  elements() {
    for (const [clave, valor] of Object.entries(this._atributs)) {
      this._element.setAttribute(clave, valor);
    }
    const contenidos = Array.isArray(this._content) ? this._content : [
      this._content
    ];
    for (const item of contenidos.filter((x) => x !== void 0)) {
      procesar(item).then((resuelto) => {
        if (typeof resuelto === "string") {
          this._element.appendChild(document.createTextNode(resuelto));
        } else if (resuelto instanceof HTMLElement || resuelto instanceof DocumentFragment) {
          this._element.appendChild(resuelto);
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
    const instanceSelf = !this._element ? this._element : this._element;
    return document.body.appendChild(instanceSelf);
  }
  getElement() {
    return this._element;
  }
  getTipo() {
    return this._tipo;
  }
  getAtributs() {
    return this._atributs;
  }
  getContent() {
    return this._content;
  }
  setElement(element) {
    this._element = element;
  }
  setTipo(tipo) {
    this._tipo = tipo;
  }
  setAtributs(atributs) {
    this._atributs = atributs;
  }
  setContent(content) {
    this._content = content;
  }
};

// core/components.ts
var Components = class {
  elements;
  tag;
  attributes;
  contents = null;
  component;
  constructor(opts) {
    this.tag = opts.tag;
    this.attributes = opts.attributes;
    this.contents = opts.contents ?? [
      this.tag
    ];
    this.component = new CreateElement(this.tag, this.attributes, this.contents);
    this.elements = this.component.getElement();
  }
  build() {
    const buildingElement = this.component;
    return buildingElement?.elements();
  }
};
var _Heading = class extends Components {
  constructor() {
    super({
      tag: "h1",
      attributes: {
        id: "encabezado"
      },
      contents: [
        "Soy un encabezado de nivel 1!\xA1"
      ]
    });
  }
};
var Header = class extends Components {
  _encabezado01;
  constructor(encabezado = new _Heading()) {
    const insertarH1 = encabezado.build();
    if (!insertarH1) {
      throw new Error("No se ha podido insertar el encabezado h1!\xA1");
    }
    super({
      tag: "header",
      attributes: {
        id: "header"
      },
      contents: [
        insertarH1
      ]
    });
    this._encabezado01 = encabezado;
  }
};

// main.ts
var OfBody = class extends Components {
  _header;
  constructor(header = new Header()) {
    const insertarHeader = header.build();
    if (!insertarHeader) {
      throw new Error("Algo no va bien.");
    }
    super({
      tag: "div",
      attributes: {
        id: "container"
      },
      contents: [
        insertarHeader
      ]
    });
    this._header = header;
  }
};
function insertarBody() {
  const body = new OfBody();
  return body.build();
}
insertarBody();
// core/createElement.ts
var CreateElement = class {
  _element;
  _tipo;
  _atributs;
  _content;
  constructor(tipo, atributs, content) {
    this._tipo = tipo;
    this._atributs = atributs;
    this._content = content;
    this._element = document.createElement(this._tipo);
  }
  elements() {
    for (const [clave, valor] of Object.entries(this._atributs)) {
      this._element.setAttribute(clave, valor);
    }
    const contenidos = Array.isArray(this._content) ? this._content : [
      this._content
    ];
    for (const item of contenidos.filter((x) => x !== void 0)) {
      procesar(item).then((resuelto) => {
        if (typeof resuelto === "string") {
          this._element.appendChild(document.createTextNode(resuelto));
        } else if (resuelto instanceof HTMLElement || resuelto instanceof DocumentFragment) {
          this._element.appendChild(resuelto);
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
    const instanceSelf = !this._element ? this._element : this._element;
    return document.body.appendChild(instanceSelf);
  }
  getElement() {
    return this._element;
  }
  getTipo() {
    return this._tipo;
  }
  getAtributs() {
    return this._atributs;
  }
  getContent() {
    return this._content;
  }
  setElement(element) {
    this._element = element;
  }
  setTipo(tipo) {
    this._tipo = tipo;
  }
  setAtributs(atributs) {
    this._atributs = atributs;
  }
  setContent(content) {
    this._content = content;
  }
};

// core/components.ts
var Components = class {
  elements;
  tag;
  attributes;
  contents = null;
  component;
  constructor(opts) {
    this.tag = opts.tag;
    this.attributes = opts.attributes;
    this.contents = opts.contents ?? [
      this.tag
    ];
    this.component = new CreateElement(this.tag, this.attributes, this.contents);
    this.elements = this.component.getElement();
  }
  build() {
    const buildingElement = this.component;
    return buildingElement?.elements();
  }
};
var _Heading = class extends Components {
  constructor() {
    super({
      tag: "h1",
      attributes: {
        id: "encabezado"
      },
      contents: [
        "Soy un encabezado de nivel 1!\xA1"
      ]
    });
  }
};
var Header = class extends Components {
  _encabezado01;
  constructor(encabezado = new _Heading()) {
    const insertarH1 = encabezado.build();
    if (!insertarH1) {
      throw new Error("No se ha podido insertar el encabezado h1!\xA1");
    }
    super({
      tag: "header",
      attributes: {
        id: "header"
      },
      contents: [
        insertarH1
      ]
    });
    this._encabezado01 = encabezado;
  }
};

// main.ts
var OfBody = class extends Components {
  _header;
  constructor(header = new Header()) {
    const insertarHeader = header.build();
    if (!insertarHeader) {
      throw new Error("Algo no va bien.");
    }
    super({
      tag: "div",
      attributes: {
        id: "container"
      },
      contents: [
        insertarHeader
      ]
    });
    this._header = header;
  }
};
function insertarBody() {
  const body = new OfBody();
  return body.build();
}
insertarBody();
