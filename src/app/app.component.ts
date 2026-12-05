import { Component } from '@angular/core';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {

  protected readonly appPages = [    
    { title: 'Seite 1: Kärtchen'    , url: '/seite1', icon: 'images' },
    { title: 'Seite 2: Kippschalter', url: '/seite2', icon: 'toggle' },
    { title: 'Seite 3: ComboBox'    , url: '/seite3', icon: 'wifi'   },
  ];
}
