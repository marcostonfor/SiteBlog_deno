import { CreateElement } from "../../core/createElement.ts";

export class Headings {
    private _element: CreateElement<keyof HTMLElementTagNameMap>;
  //  private _headingOne: Tag | Node | undefined;

    constructor(element: CreateElement<keyof HTMLElementTagNameMap>) {
        this._element = element;
    }

    public node() {
        return this._element.elements();
    }
}