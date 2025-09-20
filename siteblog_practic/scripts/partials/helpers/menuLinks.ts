import createElement from "../../../core/createElement.ts";

function aes(nombre: string, link: string) {
    const a = createElement("a", { href: link }, "linkmenu", [nombre]);
    return a;
}

const home = aes("home", "/public/md/prueba.md");
const blog = aes("blog", "#");


function lis(enlace: HTMLElement) {
    const li = createElement("li", {}, "", [enlace]);
    return li;
}


export function uls() {
    const ul = createElement("ul", { id: "menu_principal" }, "", [lis(home), lis(blog)]);
    return ul;
}
