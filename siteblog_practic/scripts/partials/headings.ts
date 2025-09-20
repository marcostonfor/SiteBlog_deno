import createElement from "../../core/createElement.ts";
import { br } from "./helpers/tagspecial.ts";


const heading01 = document.createDocumentFragment();
heading01.appendChild(createElement("em", {}, "", [ "Terminal Time!¡", br(), "PRACTIC: SiteBlog" ]));
heading01.appendChild(createElement("img", {src: "/public/img/osito.jpg", alt: "logo site"}, "", []));

const headerH2 = document.createDocumentFragment();
headerH2.appendChild(createElement("sup", {}, "", ["esto es¡", br(), "!chachi"]));
headerH2.appendChild(createElement("span", {id: ""}, "", ["Genera interfaces de usuario.", br(), "Maneja contenidos markdown¡!"]))

export { heading01, headerH2 };