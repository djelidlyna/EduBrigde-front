import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { InscriptionComponent } from './components/inscription/inscription.component';
// import { ActivateAccountComponent } from './components/activate-account/activate-account.component';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' }, // Correct : chemin relatif
  { path: 'login', component: LoginComponent },
  { path: 'register', component: InscriptionComponent },
//   { path: 'activate-account', component: ActivateAccountComponent }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthentificationRoutingModule { }
