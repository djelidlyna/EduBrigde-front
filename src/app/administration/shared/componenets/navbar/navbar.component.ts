import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TokenStorageService } from '../../../modules/authentification/services/token-storage.service';
@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {

 isLoggedIn = false;
  currentUser: any;
  username: string = '';
  photoUrl: string = '';
  role: string = '';
  score: number = 0;
  badge: string = '';

  constructor(
    private tokenStorageService: TokenStorageService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadUserData();
  }

  loadUserData(): void {
    this.isLoggedIn = !!this.tokenStorageService.getToken();
    if (this.isLoggedIn) {
      this.currentUser = this.tokenStorageService.getUser();

      // Récupération des infos
      this.username = this.currentUser?.username || 'Utilisateur';
      this.photoUrl = this.currentUser?.photoUrl || 'assets/images/default-avatar.png';
      this.role = this.currentUser?.role || 'Invité';
      this.score = this.currentUser?.score || 0;
      this.badge = this.currentUser?.badge || '';
    }
  }

  logout(): void {
    this.tokenStorageService.signOut();
    this.isLoggedIn = false;
    this.router.navigate(['/login']);
  }

  navigateToChangePassword(): void {
    this.router.navigate(['/change-password']);
  }

  navigateToProfile(): void {
    this.router.navigate(['/index/profil']);
  }

}
