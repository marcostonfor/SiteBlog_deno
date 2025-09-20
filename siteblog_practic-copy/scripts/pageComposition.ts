import createElement from "../core/createElement.ts";
import pageBody from "./fragments/body.ts";

const fullContainer = createElement("div", {id: "container"}, "container-full", pageBody);

export { fullContainer };