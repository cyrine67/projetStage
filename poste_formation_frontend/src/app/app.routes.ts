import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { DirectionDashboardComponent } from './direction-dashboard/direction-dashboard.component';
import { MainComponent } from './main/main.component';
import { ProfileComponent } from './profile/profile.component';

export const routes: Routes = [
  {
    path: '',
    component: MainComponent // This can also be a redirect to a default route if needed
  },
  {
    path: 'direction-dashboard',
    component: DirectionDashboardComponent 
  },
  {
    path: 'home',
    redirectTo: '', // Redirects /home to the root path ('')
    pathMatch: 'full' // Ensures that the redirection matches the full path
  },
  {
    path: 'profile',
    component: ProfileComponent 
  } 
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
