import { LightningElement, wire } from 'lwc';
import getTopAcc from '@salesforce/apex/accountController.getTopAcc';

export default class DemoLWC extends LightningElement {
    accounts;
     @wire(getTopAcc)
    accounts({data, error}){
		if(data){
            this.accounts =data
	    console.log('fetched data' +data);
   }
   else 
   {
	    console.log('error')
   }
}
}