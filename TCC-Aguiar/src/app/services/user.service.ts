
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private readonly apiUrl = 'http://localhost:3000/api/users';
  private readonly reportsUrl = 'http://localhost:3000/api/reports';

  constructor(private http: HttpClient) {}

  // Busca os dados do usuário autenticado.
  getMe(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/me`);
  }
  // Exclui a própria conta.
  deleteMe(password: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/me`, {
      body: { password }
    });
  }
  // Lista todos os usuários cadastrados (somente administradores).
  getAllUsers(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/`);
  }

  // Exclui a conta de um usuário pela área administrativa.
  deleteUserById(id: number, password: string, message: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`, {
      body: { password, message }
    });
  }

  // Pesquisa usuários pelo username.
  searchUsers(username: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/search`, {
      params: { username }
    });
  }

  // Pesquisa usuários e publicações pelo mesmo termo.
  searchAll(query: string): Observable<any> {
    return this.http.get<any>('http://localhost:3000/api/search', {
      params: { q: query }
    });
  }

  // Busca o perfil de outro usuário pelo ID.
  getUserById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  // Atualiza os dados do próprio perfil.
  updateMe(dados: {
    username?: string;
    bio?: string;
    neurodivergent?: boolean;
  }): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/me`, dados);
  }

  // Envia ou substitui a foto de perfil.
  uploadProfilePhoto(foto: File): Observable<any> {
    const formData = new FormData();
    formData.append('photo', foto);

    return this.http.post<any>(`${this.apiUrl}/me/photo`, formData);
  }

  // Remove a foto de perfil.
  deleteProfilePhoto(): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/me/photo`);
  }

  // Lista todas as denúncias (somente administradores).
  getAllReports(): Observable<any> {
    return this.http.get<any>(this.reportsUrl);
  }

  // Busca uma denúncia específica pelo ID (somente administradores).
  getReportById(id: number): Observable<any> {
    return this.http.get<any>(`${this.reportsUrl}/${id}`);
  }
}
