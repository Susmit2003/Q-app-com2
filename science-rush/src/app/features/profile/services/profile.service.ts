import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of, shareReplay } from 'rxjs';
import { environment } from '../../../../environments/environment'
import { PremiumPlan } from '@shared/components/premium-promo-card/premium-promo-card.component';


export interface userProfileInfo {
  email: string,
  stream: string,

}

export interface UserGems {
  balance: number
}

interface ApiResponse<T> {
  status: string;
  data: T;
}

export interface userStats{
  total_xp: number,
  streak: number,
  current_league: number,
  top_accuracy: number,
  last_active_date: string
}


@Injectable({
  providedIn: 'root'
})
export class ProfileService {

  private apiUrl = `${environment.apiUrl || '/api/v1'}/profile`;

  constructor(private http: HttpClient) {}


  getUserInfo(): Observable<userProfileInfo | null> {
    return this.fetchData<any>('user-profile', null).pipe(
      map(data => {
        if(data && data.profile) {
          return data.profile
        }
        return null
      })
    )
  }


  getUserGems(): Observable<UserGems | null> {
    return this.fetchData<any>('user-gems', null)
    .pipe(
      map(data => {
        if(data && data.wallet) {
          return {balance: data.wallet.gems}
        }
        return null
      })
    )
  
  }


  getUserStats(): Observable<userStats| null> {
    return this.fetchData<any>('user-stats', null)
    .pipe(
      map(data => {
        if(data && data.gamification) {
          return data.gamification
        }
      })
    )
  }



  private fetchData<T>(endpoint: string, fallback: T): Observable<T> {
    return this.http.get<ApiResponse<T>>(`${this.apiUrl}/${endpoint}`).pipe(
      map(response => response.data),
      shareReplay(1),
      catchError(err => {
        console.error(`Error fetching ${endpoint}:`, err);
        return of(fallback);
      })
    );
  }
}


