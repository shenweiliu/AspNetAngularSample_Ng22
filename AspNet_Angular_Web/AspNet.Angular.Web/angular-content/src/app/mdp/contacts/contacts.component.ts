import { Component, ChangeDetectionStrategy, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { MessageService } from '../../shared/services/message.service';
import * as glob from '../../shared/generals/globals';

@Component({ 
    selector: 'contacts',
    templateUrl: './contacts.component.html',
    styleUrls: ['./contacts.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager
})
export class ContactsComponent implements OnInit {    
    parentModel: any = {};

    constructor(private route: ActivatedRoute, private router: Router, private messageService: MessageService) {
    }  

    ngOnInit() {
        this.parentModel = history.state;
        if (!this.parentModel.companyId && window.sessionStorage.getItem('parentModel') != null) {
            this.parentModel = JSON.parse(window.sessionStorage.getItem('parentModel') ?? '{}');
        }               
    }
}
