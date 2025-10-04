import { LightningElement, api, wire } from 'lwc';
import getOpportunitiesByAccountId from '@salesforce/apex/AccountOpportunityService.getOpportunitiesByAccountId';

export default class AccountOpportunities extends LightningElement {
    @api recordId;
    opportunities;
    error;

    columns = [
        { label: 'Opportunity Name', fieldName: 'Name' },
        { label: 'Stage', fieldName: 'StageName' },
        { label: 'Amount', fieldName: 'Amount', type: 'currency' },
        { label: 'Close Date', fieldName: 'CloseDate', type: 'date' }
    ];

    @wire(getOpportunitiesByAccountId, { accountId: '$recordId' })
    wiredOpportunities({ error, data }) {
        if (data) {
            this.opportunities = data;
            this.error = undefined;
        } else if (error) {
            this.error = error;
            this.opportunities = undefined;
        }
    }
}
