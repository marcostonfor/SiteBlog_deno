import createElement from "../../../core/createElement.ts";
import { heading01 } from "./headings.ts";
import { section } from "./headerContentSection.ts";



const headerContent = document.createDocumentFragment();
// Encabezado h1
headerContent.appendChild(createElement("h1", {}, "", heading01));
// Section para dividir en dos partes el contenido del header
headerContent.appendChild(createElement("section", {id: "headerContent"}, "", section));



export { headerContent };