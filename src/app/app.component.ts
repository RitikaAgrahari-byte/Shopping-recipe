import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css'
})
export class AppComponent {
  loadedFeature = 'shopping-list';


  onNavigate(feature: string) {
    this.loadedFeature = feature;

  }
}
