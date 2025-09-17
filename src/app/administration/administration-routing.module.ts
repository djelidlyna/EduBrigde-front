import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminComponent } from './admin/src/app/administration/admin/src/app/administration/admin.component';
// import { AdminComponent } from './admin/admin.component';


// import { DomaineModule } from './modules/domaine/domaine.module';
// import { HomeModule } from './shared/components/home/home.module';
// import { HomeComponent } from './shared/components/home/home.component';
// import { profile } from 'console';
// import { ProfilComponent } from './shared/components/Profil/Profil.component';
// import { PointordreModule } from './modules/pointordre/pointordre.module';




const DomaineModule = () => import('./modules/domaine/domaine.module').then(m => m.DomaineModule)
const UserModule = () => import('./modules/user/user.module').then(m => m.UserModule)
// const evenementModule = () => import('./modules/evenement/evenement.module').then(m => m.EvenementModule)
// const organeModule = () => import('./modules/organe/organe.module').then(m => m.OrganeModule)
// const modeleModule = () => import('./modules/modele/modele.module').then(m => m.ModeleModule)
// const permissionModule = () => import('./modules/permission/permission.module').then(m => m.PermissionModule)
// const rolesModule = () => import('./modules/roles/roles.module').then(m => m.RolesModule)
// const tachesModule = () => import('./modules/taches/taches.module').then(m => m.TachesModule)
// const membreModule = () => import('./modules/membre/membre.module').then(m => m.MembreModule)
// const pointordreModule = () => import('./modules/pointordre/pointordre.module').then(m => m.PointordreModule)
//  const propositiondateModule = () => import('./modules/propositiondate/propositiondate.module').then(m => m. PropositiondateModule)
//  const presenceModule = () => import('./modules/presence/presence.module').then(m => m. PresenceModule)
//  const DocumentModule = () => import('./modules/document/document.module').then(m => m. DocumentModule)

//const homeModule = () => import('./modules/home/home.module').then(m => m.HomeModule)


const routes: Routes = [
  {path : "" , component : AdminComponent
    ,children : [
      {path : '' , redirectTo : 'users' , pathMatch : 'full'},
      // {path : "users" , loadChildren : UsersModule},
      {path : "Domaine" , loadChildren : DomaineModule},
    //   {path : "evenement" , loadChildren : evenementModule},
    //   {path : "organe" , loadChildren : organeModule},
    //   {path : "permission" , loadChildren : permissionModule},
    //   {path : "modele" , loadChildren : modeleModule},
    //   {path :"roles" , loadChildren : rolesModule},
    //   {path:"taches",   loadChildren:tachesModule},
    //   {path:"home", component:HomeComponent},
    //   {path:"profil",component:ProfilComponent},
    //   {path:"organe/:id/membre", loadChildren:membreModule},
    //   {path : "pointordre" , loadChildren:pointordreModule},
    //   {path : "presence" , loadChildren:presenceModule},
    //   {path : "propositiondate" , loadChildren:propositiondateModule},
    //   {path : "document" , loadChildren:DocumentModule}
      // {path:"home",  HomeComponent}

    ]
  },

];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdministrationRoutingModule { }
