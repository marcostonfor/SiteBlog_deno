import createElement from "../../../core/createElement";

const heading01 = document.createDocumentFragment();
heading01.appendChild(createElement("em", {}, "", "Terminal Time!¡"));
heading01.appendChild(createElement("img", {src: "/img/osito.jpg", alt: "logo site"}, "", ""));

export { heading01 };