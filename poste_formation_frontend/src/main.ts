import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { importProvidersFrom } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { UserService } from './app/user.service';
import { DemandeService } from './app/demande.service';

bootstrapApplication(AppComponent, {
  providers: [
    importProvidersFrom(HttpClientModule, CommonModule, FormsModule),
    provideRouter(routes),
    UserService,
    DemandeService
  ]
});
