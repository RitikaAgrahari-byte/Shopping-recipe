import {Component, EventEmitter, Output} from '@angular/core';

@Component({
    selector: 'app-header',
    standalone: false,
    templateUrl: './header.component.html',
})

export class HeaderComponent{
@Output() featureSelected = new EventEmitter<string>();

    onSelect(feature: string) {
        // Implementation for selecting a page
        this.featureSelected.emit(feature);
    }
}