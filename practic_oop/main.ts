import { Header } from "./core/components.ts";
import { Components } from './core/components.ts';
import { Contenido } from "./core/helpers/helperTipos.ts";
import { CreateElement } from './core/createElement.ts';


class OfBody extends Components<"div"> {
    private _header: Header | CreateElement<"header">;
    constructor(header: Header = new Header()) {
        const insertarHeader = header.build();
        if (!insertarHeader) {
            throw new Error("Algo no va bien.");
        }
        super({ tag: "div", attributes: { id: "container" }, contents: [insertarHeader as Contenido] });
        this._header = header;
    }
}

function insertarBody() {
    const body = new OfBody();
    return body.build();
}
insertarBody();
