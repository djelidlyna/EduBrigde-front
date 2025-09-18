import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../../../user/service/user.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-inscription',
  standalone: false,
  templateUrl: './inscription.component.html',
  styleUrls: ['./inscription.component.css']
})
export class InscriptionComponent {
 userForm!: FormGroup;
  domaines: any[] = [];
  roles: any[] = [];
  isLoading = false;
  showArrow = false;

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.loadDomaines();
    this.loadRoles();

    // Surveille les changements du formulaire pour afficher la flèche
    this.userForm.valueChanges.subscribe(() => {
      this.showArrow = this.userForm.valid;
    });
  }

  private initializeForm(): void {
    this.userForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(4)]],
      nomU: ['', [Validators.required, Validators.minLength(2)]],
      prenomU: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      numtel: ['', [Validators.pattern(/^[0-9]{10}$/)]],
      idDomaine: [null, Validators.required],
      role: [null, Validators.required],
      profileImage: [null] // pas obligatoire
    });
  }

  private loadDomaines(): void {
    // tu adaptes à ton service
    this.domaines = [
      { id: 1, nom: 'Informatique' },
      { id: 2, nom: 'Mathématiques' },
      { id: 3, nom: 'Physique' }
    ];
  }

  private loadRoles(): void {
    // tu adaptes à ton service
    this.roles = [
      { id: 1, nom: 'Admin' },
      { id: 2, nom: 'Utilisateur' }
    ];
  }

  onSubmit(): void {
    if (this.userForm.invalid) {
      this.toastr.warning('Veuillez remplir correctement le formulaire');
      return;
    }

    this.isLoading = true;
    this.userService.createUser(this.userForm.value).subscribe({
      next: () => {
        this.isLoading = false;
        this.toastr.success('Inscription réussie !');
        this.router.navigate(['/profile-picture']); // étape photo
      },
      error: () => {
        this.isLoading = false;
        this.toastr.error('Erreur lors de l’inscription');
      }
    });
  }
}
