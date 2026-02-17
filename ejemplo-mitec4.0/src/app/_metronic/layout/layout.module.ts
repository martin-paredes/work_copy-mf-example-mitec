import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { InlineSVGModule } from 'ng-inline-svg-2';
import { LayoutBmbComponent } from 'src/app/_bambo/layoutBmb/layout.component';
import { Routing_Bmb } from 'src/app/_bambo/routing';
import { userPropertiesResolver } from 'src/app/shared/services/RouteResolver.service';

@NgModule({
  imports: [
    InlineSVGModule.forRoot({
      baseUrl: window.location.hostname === 'localhost' ? '' : './',
    }),
    RouterModule.forChild([

      {
        path: '',
        component: LayoutBmbComponent,
        children: Routing_Bmb,
        resolve: {
          userProperties: userPropertiesResolver
        }
      },
    ]),
  ],
  exports: [RouterModule],
})
export class LayoutModule { }
