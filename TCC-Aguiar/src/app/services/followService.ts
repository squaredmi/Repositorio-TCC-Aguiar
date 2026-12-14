
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FollowService {

  private readonly apiUrl = 'http://localhost:3000/api/follows';

  constructor(private http: HttpClient) {}

  followUser(userId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/${userId}`, {});
  }

  unfollowUser(userId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${userId}`);
  }

  getMyFollowers(): Observable<any> {
    return this.http.get(`${this.apiUrl}/followers`);
  }

  getMyFollowing(): Observable<any> {
    return this.http.get(`${this.apiUrl}/following`);
  }
}
