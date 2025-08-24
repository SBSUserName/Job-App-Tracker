import { LightningElement, api } from 'lwc';

export default class JobCard extends LightningElement {
    @api title
    @api location;
    @api department;
}