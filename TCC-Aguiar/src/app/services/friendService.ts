
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FriendService {

  private readonly apiUrl = 'http://localhost:3000/api/friends';

  constructor(private http: HttpClient) {}

  addFriend(friendId: number): Observable<any> {
    return this.http.post(this.apiUrl, { friendId });
  }

  removeFriend(friendId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${friendId}`);
  }

  getMyFriends(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

}
