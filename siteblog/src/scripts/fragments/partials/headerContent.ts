import createElement from "../../../core/createElement";


const headerUno = document.createDocumentFragment();


const section = document.createDocumentFragment();
section.appendChild(createElement("article", {}, "headerUno", headerUno));


export { section };