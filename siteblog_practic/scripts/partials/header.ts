import createElement from "../../core/createElement.ts";
import { heading01, headerH2 } from "./headings.ts";


const headerUno = document.createDocumentFragment();
headerUno.appendChild(createElement("p", { id: "leftInheader" }, "headerParagraf", [ "Soy un parrafo de prueba." ]));
headerUno.appendChild(createElement("p", { id: "rightInheader" }, "headerParagraf", [ "Soy un segundo parrafo de prueba." ]));

const section = document.createDocumentFragment();
section.appendChild(createElement("h2", {id: ""}, "", [headerH2]));
section.appendChild(createElement("article", {}, "headerUno", headerUno));



const headerContent = document.createDocumentFragment();

// Encabezado h1
headerContent.appendChild(createElement("h1", {}, "", heading01));
// Section para dividir en dos partes el contenido del header
headerContent.appendChild(createElement("section", {id: "headerContent"}, "", section));



export { headerContent };