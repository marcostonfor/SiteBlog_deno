import createElement from "../../../core/createElement.ts";

const heading01 = document.createDocumentFragment();
heading01.appendChild(createElement("em", {}, "", "Terminal Time!¡"));
heading01.appendChild(createElement("img", {src: "/public/img/osito.jpg", alt: "logo site"}, "", ""));

export { heading01 };