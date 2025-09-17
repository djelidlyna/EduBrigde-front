import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../envirenements/envirenement';
// import { ActivationResponse, adduser, ajoutconfirm, LoginRequest, loginresponse, Menu, User, userlogin } from '../../../Model/user.model';

import { User } from '../../../modals/user.model';
@Injectable({
  providedIn: 'root'
})
export class UserService {


  constructor(private httpClient: HttpClient) { }



 loadAllUsers(): Observable<User[]> {
  return this.httpClient.get<User[]>(`${environment.BASE_URL}api/Utilisateurs/getAllUsers`);
}


createUser(userData: any): Observable<any> {
  return this.httpClient.post(`${environment.BASE_URL}api/Utilisateurs/save`, userData);
}


updateUser(id: number, userData: any): Observable<any> {

  return this.httpClient.put(`${environment.BASE_URL}api/Utilisateurs/update`, userData);
}

deleteUser(id: number): Observable<any> {
  return this.httpClient.delete(`${environment.BASE_URL}api/Utilisateurs/delete/${id}`);
}

// Dans user.service.ts
checkEmailExists(email: string): Observable<boolean> {
  return this.httpClient.get<boolean>(`${environment.BASE_URL}api/Utilisateurs/check-email?email=${email}`);
}


// Correction de la méthode updateUserStatus
updateUserStatus(userId: number, isActive: boolean): Observable<any> {
  return this.httpClient.patch(
    `${environment.BASE_URL}api/Utilisateurs/status/${userId}`,
    { isActive }
  );
}

getUserProfile(userId: number): Observable<User> {
  return this.httpClient.get<User>(`${environment.BASE_URL}api/Utilisateurs/getUserById/${userId}`);
}


assignRolesToUser(userId: number, roleIds: number[]): Observable<any> {
  return this.httpClient.post(
    `${environment.BASE_URL}api/Utilisateurs/${userId}/roles`,
    roleIds
  );
}

// user.service.ts
resendActivationEmail(idUtil: number): Observable<any> {
  return this.httpClient.post(`${environment.BASE_URL}api/Utilisateurs/${idUtil}/resend-activation`, {});
}

// sendActivationEmail(userId: number): Observable<any> {
//   return this.httpClient.post(`${environment.BASE_URL}/send-activation-email`, { userId });
// }

}











