import { CreateElement } from "../../core/createElement.ts";
import { Tag } from "../../core/helpers/helperTipos.ts";


export class EspecialTags {
    private _breakLine: Tag | CreateElement<keyof HTMLElementTagNameMap>;
    private _horizontalRule: Tag | CreateElement<keyof HTMLElementTagNameMap>;
/*     private _dividerY: Tag;
    private _dividerX: Tag; */

    constructor(breakLine?: Tag, horizontalRule?: Tag) {
        this._breakLine = breakLine as Tag;
        this._horizontalRule = horizontalRule as Tag;
    }

    public br(): Tag | CreateElement<keyof HTMLElementTagNameMap> {
       this._breakLine = new CreateElement("br", {}, []);
       return this._breakLine.elements();
    }

    public hr(): Tag | CreateElement<keyof HTMLElementTagNameMap> {
        this._horizontalRule = new CreateElement("hr", {}, []);
        return this._horizontalRule.elements();
    }

    public dividerY(): Tag {
        const verticalRule = class extends HTMLElement {
            private _shadowStyle: Tag | CreateElement<keyof HTMLElementTagNameMap>;
            private _hrY: Tag | CreateElement<keyof HTMLElementTagNameMap>;
            private hrYstyles() {
                const styleContent = `
                    .dividerY {
                        width: 0.2vw;
                        height: 10vh;
                        color: black;
                        background: fuchsia;
                    }
                `;
                return styleContent;
            }
            constructor() {
                super();
                const shadow = this.attachShadow({ mode: "open" });
                this._shadowStyle = new CreateElement("style", {}, [this.hrYstyles()]);
                this._hrY = new CreateElement("hr", { class: "dividerY" }, []);
                shadow.append(this._shadowStyle.elements() as Tag, this._hrY.elements() as Tag);
            }
        }
        customElements.define("divider-y", verticalRule);
        const verticalDividers = new verticalRule();
        return verticalDividers;
    }



}