import { Contenido, ContenidoParam, Tag } from "./helpers/helperTipos.ts";

export class CreateElement<K extends keyof HTMLElementTagNameMap> {
    private _element: HTMLElementTagNameMap[K];
    private _tipo: K;
    private _atributs: Record<string, string>;
    private _content: ContenidoParam;

    constructor(tipo: K, atributs: Record<string, string>, content: ContenidoParam) {
        this._tipo = tipo;
        this._atributs = atributs;
        this._content = content;
        this._element = document.createElement(this._tipo);
    }

    public elements(): Tag | CreateElement<keyof HTMLElementTagNameMap> | Node {


        for (const [clave, valor] of Object.entries(this._atributs)) {
            this._element.setAttribute(clave, valor);
        }

        const contenidos = Array.isArray(this._content) ? this._content : [this._content];
        for (const item of contenidos.filter((x): x is Contenido => x !== undefined)) {
            procesar(item).then((resuelto) => {
                if (typeof resuelto === "string") {
                    this._element.appendChild(document.createTextNode(resuelto));
                } else if (resuelto instanceof HTMLElement || resuelto instanceof DocumentFragment) {
                    this._element.appendChild(resuelto);
                }
            });
        }

        async function procesar(item: Contenido): Promise<string | Tag | DocumentFragment | Node | []> {
            if (typeof item === "function") {
                return await procesar(item());
            }
            if (item instanceof Promise) {
                return await item;
            }
            return item;
        }

        const instanceSelf = (!this._element) ? this._element : this._element;

        return document.body.appendChild(instanceSelf);
    }

    public getElement() {
        return this._element;
    }

    public getTipo() {
        return this._tipo;
    }

    public getAtributs() {
        return this._atributs;
    }

    public getContent() {
        return this._content;
    }

    public setElement(element: HTMLElementTagNameMap[K]){
        this._element = element;
    }

    public setTipo(tipo: K) {
        this._tipo = tipo;
    }

    public setAtributs(atributs: Record<string, string>) {
        this._atributs = atributs;
    }

    public setContent(content: ContenidoParam) {
        this._content = content;
    }
}