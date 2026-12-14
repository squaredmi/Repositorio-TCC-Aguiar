
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReportService {

  private readonly apiUrl = 'http://localhost:3000/api/reports';

  constructor(private http: HttpClient) {}

  enviarDenuncia(content: string): Observable<any> {
    return this.http.post(this.apiUrl, { content });
  }

}
