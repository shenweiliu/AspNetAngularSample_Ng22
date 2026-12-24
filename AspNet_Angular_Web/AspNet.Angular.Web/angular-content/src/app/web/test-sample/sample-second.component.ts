import { Component } from '@angular/core';

@Component({
    selector: 'sample-second',
    templateUrl: './sample-second.component.html'
})
export class SampleSecondComponent {
    
    constructor() { }
    
    openSimpleInfo() {    
        window.alert("Sample Second Test");
    }    
}
