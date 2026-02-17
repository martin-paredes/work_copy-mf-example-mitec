import { Component, model, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BmbButtonDirective, BmbFabComponent, BmbHomeCardChatComponent, BmbInteractiveIconComponent, IBmbChatMessage, BmbSidebarComponent, SidebarElement } from '@ti-tecnologico-de-monterrey-oficial/ds-ng';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet, 
    BmbButtonDirective, 
    BmbInteractiveIconComponent, 
    BmbFabComponent, BmbHomeCardChatComponent,
    BmbSidebarComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  standalone: true
})
export class App {
  protected readonly title = signal('native-federation');
  isLoading = model(false);

  currentBot = {
    "name": "TecBot",
    "icon": "bot_tecStandar"
  }

  messages: IBmbChatMessage[] = [{
    userProfile: 'asdasdsad',
    isUserMessage: false,
    type: 'text',
    content: {
      text: 'Hola, ¿en qué puedo ayudarte?'
    },
    time: new Date()
  }]

  onSendMessage(message: any) {

    this.isLoading.set(true);
    const newMessage: IBmbChatMessage = {
      userProfile: message,
      isUserMessage: true,
      type: 'text',
      content: {
        text: message
      },
      time: new Date()
    };

    this.messages = [...this.messages, newMessage];

    // simulate response tecbot
    setTimeout(() => {
      const botMessage: IBmbChatMessage = {
        userProfile: this.currentBot.icon,
        isUserMessage: false,
        type: 'text',
        content: {
          text: 'Esta es una respuesta simulada de TecBot.'
        },
        time: new Date()
      };
      this.messages = [...this.messages, botMessage];
      // Trigger change detection for
      this.isLoading.set(false);
    }, 4000);
  }


  elements: SidebarElement[][] = [
    [
      {
        id: 1,
        icon: 'assignment_add',
        title: 'Elegir documentos',
        link: '/home'
     }
    ]
  ];
}
