import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { user } from './user';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiServerUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) { }

  public getUsers(): Observable<user[]> {
    return this.http.get<user[]>(`${this.apiServerUrl}/user/all`);
  }

  public getUsersByRole(role: string): Observable<user[]> {
    return this.http.get<user[]>(`${this.apiServerUrl}/user/all/${role}`);
  }

  public adduser(user: user): Observable<user>{
    return this.http.post<user>(`${this.apiServerUrl}/user/add` , user);
  }

  public updateuser(user: user): Observable<user>{
    return this.http.post<user>(`${this.apiServerUrl}/user/update` , user);
  }

  public deleteuser(userId: number): Observable<void>{
    return this.http.delete<void>(`${this.apiServerUrl}/user/delete/${userId}`);
  }

  public getUserById(userId: number): Observable<user> {
    return this.http.get<user>(`${this.apiServerUrl}/user/find/${userId}`);
  }

  public findUserByEmailAndPassword(email: string, password: string): Observable<user> {
    return this.http.get<user>(`${this.apiServerUrl}/user/login/${email}/${password}`).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse) {
    if (error.error instanceof ErrorEvent) {
      // A client-side or network error occurred. Handle it accordingly.
      console.error('An error occurred:', error.error.message);
    } else {
      // The backend returned an unsuccessful response code.
      // The response body may contain clues as to what went wrong.
      console.error(
        `Backend returned code ${error.status}, ` +
        `body was: ${error.error}`);
    }
    // Return an observable with a user-facing error message.
    return throwError('Something bad happened; please try again later.');
  }
}
