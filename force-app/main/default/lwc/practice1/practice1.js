import { LightningElement, wire } from 'lwc';
import getJobOpenings from '@salesforce/apex/JobOpeningController.getJobOpenings';

export default class Practice1 extends LightningElement {
    jobOpenings;

    @wire(getJobOpenings)
    wiredJobs({data, error}) {
        if(data) {
            this.jobOpenings = data;
            console.log(data);
        } else if (error) {
            console.error(error);
        }
    }
}