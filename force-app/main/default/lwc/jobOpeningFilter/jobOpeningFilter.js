import { LightningElement, api } from 'lwc';
import getFieldValues from '@salesforce/apex/JobOpeningController.getFieldValues';

export default class JobOpeningFilter extends LightningElement {
    @api filterfieldapiname;
    @api filterfieldlabel;
    picklistArray;
    fieldValue;

    connectedCallback() {
        this.getFieldValuesFn();
    }

    getFieldValuesFn (){
        getFieldValues({fieldApiName: this.filterfieldapiname})
        .then(result => {
            this.picklistArray = result.map(v => ({ label: v, value: v }));
            console.log("HERE IS", this.picklistArray);
        })
        .catch(error => {
            this.error = error;
            console.log("THE ERROR", error);
        });
    }
    
    handleFilterValueChange(event) {
        this.dispatchEvent(new CustomEvent('valuechange', {
            detail: {
                 value: event.detail.value
             }
        }));
    }
}