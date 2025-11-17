import { LightningElement } from 'lwc';

export default class TwoWayBinding extends LightningElement {
    name = '';
    handleChange(event) {
        this.name = event.target.value;
    }
}