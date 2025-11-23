import { Component } from '@angular/core';

@Component({
    selector: 'app-footer',
    templateUrl: './footer.component.html',
    styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
    currentYear = new Date().getFullYear();

    subscribeToNewsletter(email: string): void {
        if (email) {
            console.log('Subscribed:', email);
            // TODO: Implement newsletter subscription
        }
    }
}
