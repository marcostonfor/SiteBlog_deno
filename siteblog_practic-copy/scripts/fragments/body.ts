import createElement from "../../core/createElement.ts";
import { headerContent } from "./partials/header.ts";
// import { content } from "./partials/mainContent.ts";


const pageBody = document.createDocumentFragment();
pageBody.appendChild(createElement("header", {}, "header", headerContent));
pageBody.appendChild(createElement("main", {id: "preview"}, "main", ""));
pageBody.appendChild(createElement("footer", {}, "footer", ""));

export default pageBody;