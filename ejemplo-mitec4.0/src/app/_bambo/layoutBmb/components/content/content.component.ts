import { Component } from '@angular/core';
import {
  BmbLayoutDirective,
  BmbLayoutItemDirective,
  BmbMultiDotPaginatorComponent,
  BmbMultiDotPaginatorItemComponent,
  BmbChatBarComponent,
  BmbSoundsCardComponent,
  BmbCardContentComponent,
  BmbLayoutGridDirective,
  BmbLayoutGridItemDirective,
  BmbHomeCardComponent,
  BmbInteractiveIconComponent,
} from '@ti-tecnologico-de-monterrey-oficial/ds-ng';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-content',
  standalone: true,
  imports: [
    RouterOutlet,
  ],
  templateUrl: './content.component.html',
  styleUrl: './content.component.scss'
})
export class ContentComponent {
  // @HostBinding('style') class = 'display: flex; height: 90vh;';

  ngAfterViewInit(): void {
    //Called after ngAfterContentInit when the component's view has been initialized. Applies to components only.
    //Add 'implements AfterViewInit' to the class.



  }

  sayHello() {
    console.log('Hello');
  }

}
