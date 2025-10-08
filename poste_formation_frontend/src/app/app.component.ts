import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { user } from './user';
import { UserService } from './user.service';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { StageService } from './stage.service';
import { stage } from './stage';
import { FormsModule } from '@angular/forms'; // Import FormsModule
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, FormsModule,RouterModule ], // Add FormsModule here
  templateUrl: './app.component.html',
  styleUrl: '../styles.css'
})
export class AppComponent {
 
 
  /*
  title = 'poste_formation_frontend';
  selectedStage: any = null;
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
    role: 'stagiaire',
    password: ''
  };

  constructor(private userService: UserService,
              private stageService: StageService,
              private router: Router) {}

  ngOnInit(): void {
    this.getStages();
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
  */
}
