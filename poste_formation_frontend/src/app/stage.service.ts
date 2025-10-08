import { Injectable } from '@angular/core';
import { stage } from './stage';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StageService {

  private apiServerUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) { }

  public getStages(): Observable<stage[]> {
    return this.http.get<stage[]>(`${this.apiServerUrl}/stage/all`);
  }

  public getStageByFkUser(fkUser: number): Observable<stage[]> {
    return this.http.get<stage[]>(`${this.apiServerUrl}/stage/all/${fkUser}`);
  }

  public addstage(stage: stage): Observable<stage>{
    return this.http.post<stage>(`${this.apiServerUrl}/stage/add` , stage);
  }

  public updatestage(stage: stage): Observable<stage>{
    return this.http.post<stage>(`${this.apiServerUrl}/stage/update` , stage);
  }

  public deletestage(stageId: number): Observable<void>{
    return this.http.delete<void>(`${this.apiServerUrl}/stage/delete/${stageId}`);
  }

  public getStageById(stageId: number): Observable<stage> {
    return this.http.get<stage>(`${this.apiServerUrl}/stage/find/${stageId}`);
  }

  public getStagesByUserId(userId: number): Observable<stage[]> {
    return this.http.get<stage[]>(`${this.apiServerUrl}/stage/all/${userId}`);
  }
}
