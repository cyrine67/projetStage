import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AppComponent } from './app.component';
import { DirectionDashboardComponent } from './direction-dashboard/direction-dashboard.component';
import { UserService } from './user.service';
import { DemandeService } from './demande.service';
import { routes } from './app.routes';
import { MainComponent } from './main/main.component';

@NgModule({
  imports: [
    BrowserModule,
    HttpClientModule,
    CommonModule,
    FormsModule,
    RouterModule.forRoot(routes),
    AppComponent, // Standalone component import
    DirectionDashboardComponent,
    MainComponent // Standalone component import
  ],
  providers: [UserService, DemandeService]
})
export class AppModule { }
