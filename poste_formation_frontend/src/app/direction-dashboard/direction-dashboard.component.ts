import { Component, OnInit } from '@angular/core';
import { UserService } from '../user.service';
import { StageService } from '../stage.service';
import { DemandeService } from '../demande.service';
import { user } from '../user';
import { stage } from '../stage';
import { RouterModule, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-direction-dashboard',
  standalone: true,
  imports: [RouterOutlet, CommonModule, FormsModule,RouterModule],
  templateUrl: './direction-dashboard.component.html',
  styleUrl: '../../styles.css'
})
export class DirectionDashboardComponent implements OnInit{

  public encadrantsWithStages: { encadrant: user, stages: stage[] }[] = [];
  selectedencadrant: any = null;
  public users: user[] = []; 
  public stages: stage[] = [];
  public newUser: user = {
    id: 0,
    nom: '',
    prenom: '',
    email: '',
    telephone: 0,
    departement: '',
    CV: '',
    date_naissance: new Date(),
    niveau: '',
    specialite: '',
    role: 'encadrant',
    password: ''
  };

  constructor(private userService: UserService,
    private stageService: StageService,
    private demandeService: DemandeService) {}

    ngOnInit(): void {
      this.getUsersByRole("encadrant");
      this.getEncadrantsWithStages();

    }


    public getUsersByRole(Role:string): void {
      this.userService.getUsersByRole(Role).subscribe(
        (response: user[]) => {
          this.users = response;
        },
        (error: HttpErrorResponse) => alert(error.message)
      );
    }

    openencadrantModal(user: any) {
      this.selectedencadrant = user;
      const modalElement = document.getElementById('encadrantModal');
      if (modalElement) {
        const modal = new (window as any).bootstrap.Modal(modalElement);
        modal.show();
      }
    }
  
    closeencadrantModal() {
      this.selectedencadrant = null;
      const modalElement = document.getElementById('encadrantModal');
      if (modalElement) {
        const modal = (window as any).bootstrap.Modal.getInstance(modalElement);
        if (modal) {
          modal.hide();
        }
      }
    }

    private getEncadrantsWithStages(): void {
      this.userService.getUsersByRole("encadrant").subscribe(
        (encadrants: user[]) => {
          const stageRequests = encadrants.map(encadrant =>
            this.stageService.getStageByFkUser(encadrant.id)
          );
  
          forkJoin(stageRequests).subscribe(
            (stagesArray: stage[][]) => {
              this.encadrantsWithStages = encadrants.map((encadrant, index) => ({
                encadrant,
                stages: stagesArray[index]
              }));
            },
            (error: HttpErrorResponse) => alert(error.message)
          );
        },
        (error: HttpErrorResponse) => alert(error.message)
      );
    }
  
    public deleteUser(userId: number): void {
      if (confirm('Are you sure you want to delete this user?')) {
        this.userService.deleteuser(userId).subscribe(
          () => {
            // Remove the deleted user from the local list
            this.users = this.users.filter(user => user.id !== userId);
            alert('User deleted successfully!');
          },
          (error: HttpErrorResponse) => {
            alert('An error occurred while deleting the user. Please try again.');
          }
        );
      }
    }



    
  onSubmit() {
    this.newUser.password = this.generateRandomPassword(12);
  
    // Prepare the data to be sent
    const userPayload = {
      id: 0,  // Include a default value or handle this field appropriately
      nom: this.newUser.nom,
      prenom: this.newUser.prenom,
      email: this.newUser.email,
      telephone: this.newUser.telephone,
      departement: this.newUser.departement,
      date_naissance: this.newUser.date_naissance,  // Send the Date object directly
      niveau: this.newUser.niveau,
      specialite: this.newUser.specialite,
      role: this.newUser.role,
      password: this.newUser.password,
      CV: ''  // File path as a string
    };
  
    this.userService.adduser(userPayload).subscribe(
      (response) => {
        console.log('User registered successfully', response);
        this.closeencadrantModal();  // Close the modal after successful registration
      },
      (error: HttpErrorResponse) => {
        console.error('Error registering user', error);
      }
    );
  }
  
  generateRandomPassword(length: number): string {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#';
    let password = '';
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length);
      password += characters[randomIndex];
    }
    return password;
  }


  public updateEncadrant(): void {
    if (this.selectedencadrant) {
      this.userService.updateuser(this.selectedencadrant).subscribe(
        (updatedUser) => {
          console.log('Encadrant updated successfully', updatedUser);
          this.closeencadrantModal();
          // Update the local list if needed
        },
        (error: HttpErrorResponse) => {
          console.error('Error updating encadrant', error);
          alert('An error occurred while updating the encadrant. Please try again.');
        }
      );
    }
  }


}
