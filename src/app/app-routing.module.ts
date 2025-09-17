import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { errorPageComponent } from './administration/shared/componenets/errorpage/404page.component';
import { LandingPageComponent } from './administration/shared/componenets/landingpage/landingpage.component';
// import { ActivateAccountComponent } from './administration/modules/authentification/components/activate-account/activate-account.component';
// import { UnauthorizedComponent } from './administration/shared/components/unauthorized/unauthorized.component';
// import { ActivateAccountComponent } from './activate-account/activate-account.component';
// import { ConfirmTokenComponent } from './activate-account/confirm-token.component';

// import { AuthGuard } from './administration/modules/authentification/guards/auth.guard';
// import { ChangePasswordComponent } from './administration/shared/components/change-password/change-password.component';
// import { ProfileComponent } from './administration/modules/users/components/profile/profile.component';
// import { HomeComponent } from './administration/shared/components/home/home.component';

const administrationModule = () => import('./administration/administration.module').then(m => m.AdministrationModule)
const authenticationModule = () => import('./administration/modules/authentification/authentification.module').then(m => m.AuthentificationModule)

const routes: Routes = [
     {path : '' , component: LandingPageComponent},
  {path : 'a' , redirectTo : 'auth' , pathMatch : 'full'},
  {path : 'auth' , loadChildren : authenticationModule},
  {path: 'index', loadChildren : administrationModule },
//   { path: 'activate-account', component: ActivateAccountComponent },

//   { path: 'unauthorized',component: UnauthorizedComponent},

//   { path: 'change-password', component: ChangePasswordComponent,canActivate: [AuthGuard]},
  {path: '**', component : errorPageComponent},
  // {path:'profile',component: ProfileComponent},

];

@NgModule({
  imports: [RouterModule.forRoot(routes,{useHash:true,  anchorScrolling: 'enabled'})],
  exports: [RouterModule]
})
export class AppRoutingModule { }
