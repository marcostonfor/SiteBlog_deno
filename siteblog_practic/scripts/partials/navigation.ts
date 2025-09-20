import createElement from "../../core/createElement.ts";
import { uls } from "./helpers/menuLinks.ts";

/* const ul = document.createDocumentFragment();
ul.appendChild(createElement("ul", {id: "menu_principal"}, "", [])); */

const nav = document.createDocumentFragment();
nav.appendChild(createElement("nav", {id: ""}, "", [uls()]));

export { nav };