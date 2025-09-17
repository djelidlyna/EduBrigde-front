
import { NgModule } from '@angular/core';
import { CommonModule, NgClass } from '@angular/common';
import { RouterModule, RouterOutlet } from '@angular/router';
import { AdministrationRoutingModule } from './administration-routing.module';
import { AdminComponent } from './admin/src/app/administration/admin/src/app/administration/admin.component';
// import { SidemenuComponent } from './shared/components/sidemenu/sidemenu.component';
// import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { ToastrModule } from 'ngx-toastr';
import { NavbarComponent } from './shared/componenets/navbar/navbar.component';
import { SidemenuComponent } from './shared/componenets/sidemenu/sidemenu.component';
//  import { HomeComponent } from './shared/componenets/home/home.component';



@NgModule({
  declarations: [
    AdminComponent,
    SidemenuComponent,
     NavbarComponent,
    //  HomeComponent
  ],
  imports: [
    CommonModule,
    AdministrationRoutingModule,
    RouterModule,

  
    ToastrModule.forRoot(),
    // HomeComponent,
  ]
})
export class AdministrationModule { }
