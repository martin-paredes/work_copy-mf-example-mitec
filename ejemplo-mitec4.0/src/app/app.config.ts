import {
  ApplicationConfig,
  importProvidersFrom,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import {
  provideRouter,
  withComponentInputBinding,
  withViewTransitions,
} from '@angular/router';
import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { InlineSVGModule } from 'ng-inline-svg-2';
import {
  HTTP_INTERCEPTORS,
  provideHttpClient,
  withFetch,
} from '@angular/common/http';
import { AppRoutingModule, routes } from './app-routing.module';
import { ClipboardModule } from 'ngx-clipboard';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { FullCalendarModule } from '@fullcalendar/angular';
import { FlatpickrModule } from 'angularx-flatpickr';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatChipsModule } from '@angular/material/chips';
import { ModalModule } from 'ngx-bootstrap/modal';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LayoutModule } from './_metronic/layout/layout.module';

export const appConfig: ApplicationConfig = {
  providers: [
    importProvidersFrom(
      AppRoutingModule,
      BrowserModule,
      TranslateModule.forRoot(),
      ClipboardModule,
      InlineSVGModule.forRoot({
        baseUrl: window.location.hostname === 'localhost' ? '' : './',
      }),
      CommonModule,
      FullCalendarModule,
      FlatpickrModule.forRoot(),
      MatDialogModule,
      MatFormFieldModule,
      MatSelectModule,
      MatIconModule,
      MatInputModule,
      MatChipsModule,
      ModalModule.forRoot(),
      NgbModule,
      FormsModule,
      ReactiveFormsModule,
      LayoutModule
    ),
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withViewTransitions({
        skipInitialTransition: true,
      })
    ),
    provideHttpClient(withFetch()),
  ],
};
