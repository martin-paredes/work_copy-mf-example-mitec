import { Component, inject, input, model, signal, WritableSignal } from '@angular/core';
import { LayoutService } from '../../../services/layout.service';
import { BmbProfileComponent, IBmbCollaboratorProfileData } from '@ti-tecnologico-de-monterrey-oficial/ds-ng';

@Component({
  selector: 'app-profile-collaborator',
  imports: [
    BmbProfileComponent,
  ],
  templateUrl: './profile-collaborator.component.html',
  styleUrl: './profile-collaborator.component.scss',
  standalone: true
})
export class ProfileCollaboratorComponent {

  activeProfile = model(false)


  public ColaboradorData: WritableSignal<IBmbCollaboratorProfileData> = signal({
    userData: {
      name: '',
      userImg: 'https://cdntec.azureedge.net/mitec4/defaultImg/user.png',
      email: '',
    },
    position: '',
    area: '',
    leader: {
      userData: {
        name: '',
        userImg: 'https://cdntec.azureedge.net/mitec4/defaultImg/user.png',
        email: '',
      },
      hierarchyLink: '',
      hierarchyTarget: '_blank'
    },
    generalist: {
      userData: {
        name: '',
        userImg: 'https://cdntec.azureedge.net/mitec4/defaultImg/user.png',
        email: '',
      },
      hierarchyLink: '',
      hierarchyTarget: '_blank'
    }
  })

  ngOnInit() {
    this.setColaboradorData();
    this.setPerfilSap();
  }

  setPerfilSap() {
    this.ColaboradorData.update(data => {
      data.leader.userData.name = 'Juan Perez';
      data.leader.userData.email = 'Juan.Perez@example.com';
      data.generalist.userData.name = 'Generalist Name';
      data.generalist.userData.email = 'generalist@example.com';
      return data
    })
  }

  setPhotoLeaderGeneralist(nomina: string, type: 'leader' | 'generalist' = 'leader') {

    this.ColaboradorData.update(data => {
      if (type === 'leader') {
        data.leader.userData.userImg = '';
      } else {
        data.generalist.userData.userImg = '';
      }
      return data
    })

  }


  setColaboradorData() {
    this.ColaboradorData.update(data => {
      data.userData.email = 'Prueba.demo@demo.mx';
      data.userData.name = 'Prueba Demo';
      data.position = 'Demo Position';
      data.area = 'Demo Area';
      return data
    })
  }

  handleCloseSession(event: any) {
    console.log("Close Sesion")
    window.location.href = '/Auth/Logout';
  }

  handleCloseProfile(event: any) {
    console.log('Close Profile')
  }

}
