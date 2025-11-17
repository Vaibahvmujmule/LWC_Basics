import { LightningElement } from 'lwc';

export default class ForLoops extends LightningElement {
    numbers = [1, 2, 3, 4, 5];
    showNumbers = false;

    handleShowNumbers() {
        this.showNumbers = true;
    }
}