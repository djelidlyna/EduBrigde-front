import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { TokenStorageService } from '../../services/token-storage.service';
// import { AuthStateService } from '../../services/auth-state.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  standalone: false,
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  Loginform: FormGroup;
  isLoggedIn = false;
  isLoginFailed = false;
  errorMessage = '';
  fieldTextType = false; // toggle visibilité mot de passe

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private tokenStorage: TokenStorageService,
    // private authStateService: AuthStateService,
    private router: Router
  ) {
    // Initialisation du formulaire
    this.Loginform = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

    // Vérifie si déjà connecté
    if (this.tokenStorage.getToken()) {
      this.isLoggedIn = true;
    }
  }

  // Raccourci pour accéder facilement aux champs du formulaire
  get f() {
    return this.Loginform.controls;
  }

  // Toggle affichage mot de passe
  toggleFieldTextType() {
    this.fieldTextType = !this.fieldTextType;
  }

  // Soumission du formulaire
  userlogged(): void {
    this.Loginform.markAllAsTouched();

    if (this.Loginform.invalid) {
      return;
    }

    const { username, password } = this.Loginform.value;

    this.authService.login({ username, password }).subscribe({
      next: (data: { token: string; }) => {
        // Sauvegarde token et user
        this.tokenStorage.saveToken(data.token);
        this.tokenStorage.saveUser(data);

        // Mise à jour des états
        this.isLoginFailed = false;
        this.isLoggedIn = true;
        // this.authStateService.emitLoginStatus(true);

        // Redirection vers l’accueil (ou une autre page)
        this.router.navigate(['/index/home']);
      },
      error: (err: { error: { message: string; }; }) => {
        this.errorMessage = err.error?.message || 'Nom d\'utilisateur ou mot de passe incorrect';
        this.isLoginFailed = true;
      }
    });
  }
}
