import { CreateElement } from "../core/createElement.ts";
import { Contenido } from "../core/helpers/helperTipos.ts";

export class Body {
    public container: CreateElement<keyof HTMLElementTagNameMap>;
    public header: CreateElement<keyof HTMLElementTagNameMap>;
    public content: Contenido;

    constructor(container: CreateElement<keyof HTMLElementTagNameMap>, enHeader: Contenido) {
        this.container = container;
        this.content = enHeader;
        this.header = new CreateElement("header", {}, [this.content]);
      //  this.header.appendChild(this.header.elements() as Node);
    }    
} 