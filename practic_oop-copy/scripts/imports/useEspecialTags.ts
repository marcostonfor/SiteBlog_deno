import { EspecialTags } from "../components/especialTags.ts";


const saltosDeLinea = new EspecialTags();
export function breakLine() {
    return saltosDeLinea.br();
}

const hr = new EspecialTags();
export function horizontalRules() {
    return hr.hr();
}

const divisorVertical = new EspecialTags();
export function verticalRules() {
    return divisorVertical.dividerY();
}