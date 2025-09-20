import createElement from "../../core/createElement";
import { headerContent } from "./partials/header";
import { content } from "./partials/mainContent";


const pageBody = document.createDocumentFragment();
pageBody.appendChild(createElement("header", {}, "header", headerContent));
pageBody.appendChild(createElement("main", {id: "preview"}, "main", content));
pageBody.appendChild(createElement("footer", {}, "footer", ""));

export default pageBody;