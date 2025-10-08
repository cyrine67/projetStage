import { Component, OnInit } from '@angular/core';
import { user } from '../user';
import { stage } from '../stage';
import { UserService } from '../user.service';
import { StageService } from '../stage.service';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { waitForAsync } from '@angular/core/testing';
import { delay } from 'rxjs';
import { DemandeService } from '../demande.service';
import { demande } from '../demande';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [RouterOutlet, CommonModule, FormsModule,RouterModule ],
  templateUrl: './main.component.html',
  styleUrl: '../../styles.css'
})
export class MainComponent implements OnInit {
  selectedStage: any = null;
  loggedUser : any = null ;
  public users: user[] = []; 
  public stages: stage[] = [];
  demandes: demande[] = [];
  email: string = '';
  password: string = '';
  errorMessage: string = '';
  isLoggedIn: boolean = false;
  hasApplied: boolean = false;
  public demande: demande ={
    id: 0,
    fkStage:  0,
    fkUser:   0,
    etat: "pending"
  };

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
    role: 'stagiaire',
    password: ''
  };

  constructor(private userService: UserService,
              private stageService: StageService,
              private demandeService: DemandeService,
              private router: Router) {}

  ngOnInit(): void {
    this.getStages();
    this.checkLoginStatus();

    if(this.isLoggedIn)
    {

    }
  }

  checkLoginStatus() {
    const user = localStorage.getItem('currentUser');
    this.isLoggedIn = user !== null;
  }

  public getUsers(): void {
    this.userService.getUsers().subscribe(
      (response: user[]) => {
        this.users = response;
      },
      (error: HttpErrorResponse) => alert(error.message)
    );
  }

  public getStages(): void {
    this.stageService.getStages().subscribe(
      (response: stage[]) => {
        this.stages = response;
      },
      (error: HttpErrorResponse) => alert(error.message)
    );
  }

  openStageModal(stage: any) {
    this.selectedStage = stage;
    const modalElement = document.getElementById('stageModal');
    if (modalElement) {
      const modal = new (window as any).bootstrap.Modal(modalElement);
      modal.show();
    }
    this.checkUserApplication(this.selectedStage.id);
  }

  checkUserApplication(stageId: number): void {
    this.loggedUser=this.getLoggedInUser();
    this.demandeService.getDemandesByUserId(this.loggedUser.id).subscribe({
      next: (demandes) => {
        this.demandes = demandes;
        this.hasApplied = this.demandes.some(demande => demande.fkStage === stageId);
      },
      error: (error) => {
        console.error('Error fetching demandes:', error);
      }
    });
  }

  closeStageModal() {
    this.selectedStage = null;
    const modalElement = document.getElementById('stageModal');
    if (modalElement) {
      const modal = (window as any).bootstrap.Modal.getInstance(modalElement);
      if (modal) {
        modal.hide();
      }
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
        this.closeCreateModal();  // Close the modal after successful registration
      },
      (error: HttpErrorResponse) => {
        console.error('Error registering user', error);
      }
    );
  }
  

  closeCreateModal() {
    const modalElement = document.getElementById('createModal');
    if (modalElement) {
      const modal = (window as any).bootstrap.Modal.getInstance(modalElement);
      if (modal) {
        modal.hide();
      }
    }
  }

  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      // Get file name
      this.newUser.CV = file.name; // Save file name or path as needed
    }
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

  navigateToNewPage() {
    this.router.navigate(['/direction-dashboard']);
  }

  // Inside your login function in the component
  login() {
    this.errorMessage = ''; // Clear previous error message
    this.userService.findUserByEmailAndPassword(this.email, this.password).subscribe(
      (user: user) => {
        localStorage.setItem('currentUser', JSON.stringify(user));
         // Close the modal
         const modalElement = document.getElementById('LoginModal');
         if (modalElement) {
           const modal = new (window as any).bootstrap.Modal(modalElement);
           modal.hide();
           delay(1000);
         }
          if(user.role==="direction")
          {
            this.router.navigate(['direction-dashboard']);
          }
          else
          {
            this.router.navigate(['/']);
            window.location.reload();
          }
      },
      (error: HttpErrorResponse) => {
        this.errorMessage = 'Invalid email or password.'; // Set new error message
      }
    );
  }
  

  getLoggedInUser(): user | null {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  }
  
  logout() {
    localStorage.removeItem('currentUser');
    this.isLoggedIn = false;
    // Optionally, navigate to a different page
    this.router.navigate(['/']);
  }

  applyToStage(stageid: number): void {

    this.loggedUser = this.getLoggedInUser();
    
    // Initialize this.demande if not already initialized
    this.demande = {
        id: 0,
        fkStage: stageid,
        fkUser: this.loggedUser.id,
        etat: "pending"
        // Add other required fields here if needed
    };
    
    this.demandeService.adddemande(this.demande).subscribe({
        next: (response) => {
            console.log('Demande added successfully:', response);
            // Optionally, close the modal or provide user feedback here
        },
        error: (error) => {
            console.error('Error adding demande:', error);
            // Optionally, provide error feedback to the user here
        }
    });
  }
}
