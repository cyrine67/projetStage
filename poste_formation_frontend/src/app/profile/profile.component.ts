import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { DemandeService } from '../demande.service';
import { StageService } from '../stage.service';
import { UserService } from '../user.service';
import { user } from '../user';
import { RouterModule, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { demande } from '../demande';
import { stage } from '../stage';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [RouterOutlet, CommonModule, FormsModule,RouterModule],
  templateUrl: './profile.component.html',
  styleUrl: '../../styles.css'
})
export class ProfileComponent implements OnInit{
  stageE: stage[] = [] ;
  demandes: demande[] = [];
  stages: Map<number, stage> = new Map(); 

  selecteduser: any = null;
  selectedstagiaire: any = null;
  user: user = {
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
    role: '',
    password: ''
  };

  LoggedIn: any = null ;

  
  constructor(private userService: UserService,
    private stageService: StageService,
    private demandeService: DemandeService,
    ) {}

   

    ngOnInit(): void {
      this.LoggedIn=this.getLoggedInUser();

      const userId = this.LoggedIn.id; // Set this dynamically based on the logged-in user

      this.userService.getUserById(userId).subscribe(
        userData => {
          this.user = userData;

          if (userData.role === 'stagiaire') 
            {
            this.demandeService.getDemandesByUserId(userId).subscribe(
              (demandes: demande[]) => {
                this.demandes = demandes;
        
                // Fetch stage for each demande
                demandes.forEach(demande => {
                  this.stageService.getStageById(demande.fkStage).subscribe(
                    (stage: stage) => {
                      this.stages.set(demande.id, stage);
                    },
                    error => console.error('Error fetching stage:', error)
                  );
                });
              },
              error => console.error('Error fetching demandes:', error)
            );


          } 
          else 
          {
            this.loadStagesAndDemandes(userId);
          }
        },
        error => {
          console.error('Error fetching user data:', error);
        }
      );
    }

    loadStagesAndDemandes(userId: number): void {
      this.stageService.getStageByFkUser(userId).subscribe(
        (stages: stage[]) => {
          this.stageE = stages;
  
          stages.forEach(stage => {
            this.demandeService.getDemandesByStageId(stage.id).subscribe(
              (demandes: demande[]) => {
                this.demandes = [...this.demandes, ...demandes];
              },
              error => console.error('Error fetching demandes:', error)
            );
          });
        },
        error => console.error('Error fetching stages:', error)
      );
    }

  openuserModal(user: any) {
    this.selecteduser = user;
    const modalElement = document.getElementById('userModal');
    if (modalElement) {
      const modal = new (window as any).bootstrap.Modal(modalElement);
      modal.show();
    }
    
  }

  getUserById(id: number): void {
    this.userService.getUserById(id).subscribe(
      (userData: user) => {
        this.user = userData;
      },
      (error) => {
        console.error('Error fetching user data:', error);
      }
    );
  }

  closeuserModal() {
    this.selecteduser = null;
    const modalElement = document.getElementById('userModal');
    if (modalElement) {
      const modal = (window as any).bootstrap.Modal.getInstance(modalElement);
      if (modal) {
        modal.hide();
      }
    }
  }

  public updateuser(): void {
    if (this.selecteduser) {
      this.userService.updateuser(this.selecteduser).subscribe(
        (updatedUser) => {
          console.log('user updated successfully', updatedUser);
          this.closeuserModal();
          // Update the local list if needed
        },
        (error: HttpErrorResponse) => {
          console.error('Error updating user', error);
          alert('An error occurred while updating the user. Please try again.');
        }
      );
    }
  }


  getStageDescription(demandeId: number): string {
    const stage = this.stages.get(demandeId);
    return stage ? stage.description : 'Loading...';
  }

  deleteDemande(demandeId: number): void {
    if (confirm('Are you sure you want to delete this user?')) {
        this.demandeService.deletedemande(demandeId).subscribe(
          () => {
            // Remove the deleted user from the local list
            alert('User deleted successfully!');
          },
          (error: HttpErrorResponse) => {
            alert('An error occurred while deleting the user. Please try again.');
          }
        );
      }
  }
  

  ViewStagiaire(id: number): void{
    this.userService.getUserById(id).subscribe(
      (userData: user) => {
        this.selectedstagiaire = userData;
      },
      (error) => {
        console.error('Error fetching user data:', error);
      }
    );
    this.openuserModal(this.selectedstagiaire);
    this.selectedstagiaire=null;
  }

  getLoggedInUser(): user | null {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  }

}
