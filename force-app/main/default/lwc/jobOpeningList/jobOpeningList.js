import { LightningElement, track } from 'lwc';
import getJobOpenings from '@salesforce/apex/JobOpeningController.getJobOpenings';

export default class JobOpeningList extends LightningElement {
    @track departmentFilter = '';
    @track locationFilter = '';
    @track jobOpenings = [];
    @track error;
    locationArray = [];
    locationError;

    columns = [
        { label: 'Job Title', fieldName: 'Job_Title__c' },
        { label: 'Department', fieldName: 'Department__c' },
        { label: 'Location', fieldName: 'Location__c' }
    ];

    connectedCallback() {
        this.loadJobs();
    }

    // renderedCallback() {
    //     console.log("RENDERED CALL BACK!!!");
    //     getJobOpenings({ departmentFilter: this.departmentFilter, locationFilter: this.locationFilter })
    //         .then(result => {
    //             this.jobOpenings = result;
    //             this.error = undefined;
    //         })
    //         .catch(error => {
    //             this.error = error;
    //             this.jobOpenings = [];
    //         });
    // }

    loadJobs() {
        getJobOpenings({ departmentFilter: this.departmentFilter, locationFilter: this.locationFilter })
            .then(result => {
                this.jobOpenings = result;
                this.error = undefined;
            })
            .catch(error => {
                this.error = error;
                this.jobOpenings = [];
            });
    }

    handleDepartmentChange(event) {
        this.departmentFilter = event.detail.value;
        this.loadJobs();
    }

    handleLocationChange(event) {
        this.locationFilter = event.detail.value;
        this.loadJobs();
    }
}
