import { Component } from "@engine/core/Component";

export class DiodeComponent extends Component {
    public value: string;
    public index: number;
    public isOn: boolean;

    constructor(value: string, index: number, isOn: boolean = false) {
        super();
        this.value = value;
        this.index = index;
        this.isOn = isOn;
    }
}
