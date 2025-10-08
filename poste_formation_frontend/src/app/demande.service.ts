import { Injectable } from '@angular/core';
import { demande } from './demande';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DemandeService {

  private apiServerUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) { }

  public getdemandes(): Observable<demande[]> {
    return this.http.get<demande[]>(`${this.apiServerUrl}/demande/all`);
  }

  public adddemande(demande: demande): Observable<demande>{
    return this.http.post<demande>(`${this.apiServerUrl}/demande/add` , demande);
  }

  public updatedemande(demande: demande): Observable<demande>{
    return this.http.post<demande>(`${this.apiServerUrl}/demande/update` , demande);
  }

  public deletedemande(demandeId: number): Observable<void>{
    return this.http.delete<void>(`${this.apiServerUrl}/demande/delete/${demandeId}`);
  }

  public getDemandesByUserId(userId: number): Observable<demande[]> {
    return this.http.get<demande[]>(`${this.apiServerUrl}/demande/all/user/${userId}`);
  }
  
  public getDemandesByStageId(stageId: number): Observable<demande[]> {
    return this.http.get<demande[]>(`${this.apiServerUrl}/demande/all/stage/${stageId}`);
  }

}
