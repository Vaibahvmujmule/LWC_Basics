import { LightningElement,wire } from 'lwc';
import getTopAcc from '@salesforce/apex/accountController.getTopAcc';

export default class AccountList extends LightningElement {
    accounts;
    error;

    columns = [
        { label: 'Name', fieldName: 'Name', type: 'text' },
        { label: 'Phone', fieldName: 'Phone', type: 'phone' }
    ];

    @wire(getTopAcc)
    wiredAccounts({ error, data }) {
        if (data) {
            this.accounts = data;
            this.error = undefined;
        } else if (error) {
            this.error = error;
            this.accounts = undefined;
        }
    }
}
