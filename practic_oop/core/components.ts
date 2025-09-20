import { CreateElement } from "./createElement.ts";
import { Contenido, ContenidoParam } from "./helpers/helperTipos.ts";

export abstract class Components<K extends keyof HTMLElementTagNameMap> {
    protected elements: HTMLElement;
    protected tag: K;
    protected attributes: Record<string, string>;
    protected contents: ContenidoParam | Contenido | [] | null = null;
    protected component?;


    constructor(opts: { tag: K, attributes: Record<string, string>, contents?: ContenidoParam | Contenido | [] }) {
        this.tag = opts.tag;
        this.attributes = opts.attributes;
        this.contents = opts.contents ?? [this.tag];
        this.component = new CreateElement(this.tag, this.attributes, this.contents);
        this.elements = this.component.getElement();
    }

    public build() {
        const buildingElement = this.component;
        return buildingElement?.elements();

    }
}

class _Heading extends Components<"h1"> {
    constructor() {
        super({ tag: "h1", attributes: { id: "encabezado" }, contents: ["Soy un encabezado de nivel 1!¡"] });
    }
}

export class Header extends Components<"header"> {
    private _encabezado01: _Heading;
    constructor(encabezado: _Heading = new _Heading()) {
        const insertarH1 = encabezado.build();
        if (!insertarH1) {
            throw new Error("No se ha podido insertar el encabezado h1!¡");
        }
        super({ tag: "header", attributes: { id: "header" }, contents: [insertarH1 as Contenido] });
        this._encabezado01 = encabezado;

    }
}