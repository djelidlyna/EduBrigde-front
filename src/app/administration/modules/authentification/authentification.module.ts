import { NgModule } from '@angular/core';
import { CommonModule, NgClass } from '@angular/common';
import { LoginComponent } from './components/login/login.component';
import { AuthentificationRoutingModule } from './authentification-routing.module';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
// import { MaterialModule } from '../../../materialmodule';
import { RouterLink, RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
// import { UserService } from '../users/services/user.service';
import { ToastrService } from 'ngx-toastr';
import { UserService } from '../user/service/user.service';
import { InscriptionComponent } from './components/inscription/inscription.component';

@NgModule({
  declarations: [LoginComponent,InscriptionComponent],
  imports: [
    CommonModule,
  
    AuthentificationRoutingModule,
    ReactiveFormsModule,
    RouterModule,
    
  

  ],
  providers:[UserService]
})
export class AuthentificationModule { }
