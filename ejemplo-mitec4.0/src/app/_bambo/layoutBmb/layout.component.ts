import { Component, inject } from '@angular/core';
import { ContentComponent } from './components/content/content.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { TopbarComponent } from './components/topbar/topbar.component';


@Component({
  selector: 'app-layout-bmb',
  imports: [TopbarComponent, SidebarComponent, ContentComponent],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss',
  standalone: true,
})
export class LayoutBmbComponent {

  constructor() {
    this.initScripts();
  }

  initScripts() { }
}
