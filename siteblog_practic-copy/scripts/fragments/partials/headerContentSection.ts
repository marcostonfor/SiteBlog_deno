import createElement from "../../../core/createElement.ts";
import { h3inparagraf } from "./helpers/subtitlesHeader.ts";


const headerUno = document.createDocumentFragment();
headerUno.appendChild(createElement("p", { id: "subtitlesParagraf" }, "headerParagraf", [ h3inparagraf, "Soy un parrafo de prueba." ]));
headerUno.appendChild(createElement("p", { id: "contextParagraf" }, "headerParagraf", "Soy un segundo parrafo de prueba."));
/* 
document.addEventListener("DOMContentLoaded", ()=>{
if (paragrafSubtitle) {
    paragrafSubtitle.appendChild(h3inparagraf);
}
});

 */
const section = document.createDocumentFragment();
section.appendChild(createElement("article", {}, "headerUno", headerUno));


export { section };