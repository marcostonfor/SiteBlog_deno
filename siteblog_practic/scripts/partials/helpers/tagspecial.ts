import createElement from "../../../core/createElement.ts";


export function br() {
    const breakLine = createElement("br", {}, "", []);
    return breakLine;
}



const horizontalRule = createElement("hr", {}, "", []);

const dividerY = createElement("hr", {id: ""}, "dividerY", []);
const dividerX = createElement("hr", {id: ""}, "dividerX", []);

export { horizontalRule, dividerY, dividerX };