import createElement from "../core/createElement.ts";
import { headerContent } from "./partials/header.ts";
import { nav } from "./partials/navigation.ts";

const pageBody = document.createDocumentFragment();
pageBody.appendChild(createElement("header", {}, "header", headerContent));
pageBody.appendChild(createElement("main", {id: "preview"}, "main", ""));
pageBody.appendChild(createElement("footer", {}, "footer", ""));

const menu = document.createDocumentFragment();
menu.appendChild(createElement("aside", {id: "navigation"}, "", [nav]));

const partialBody = document.createDocumentFragment();
partialBody.appendChild(createElement("section", {id: "bodyPartial"}, "", [pageBody]));


const container = createElement("div", {id: "container"}, "container", [menu, partialBody]);


export default container;