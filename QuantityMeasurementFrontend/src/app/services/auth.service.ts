import { isPlatformBrowser } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { inject, Injectable, signal, computed, PLATFORM_ID } from "@angular/core";
import { Observable, tap } from "rxjs";
import { LoginData} from "../model/login.model";
import { RegisterData } from "../model/register.model";
import { enviornment } from "../../enviornment/enviornment";

@Injectable({ providedIn: 'root' })
export class AuthService {
    http = inject(HttpClient);
    platformId = inject(PLATFORM_ID);

    accessToken = signal<string | null>(
        isPlatformBrowser(this.platformId) ? localStorage.getItem('token') : null);

    public isAuthenticated = computed(() => !!this.accessToken());

    private handleAuth(token: string) {
        this.accessToken.set(token);
        if (isPlatformBrowser(this.platformId)) {
            localStorage.setItem('token', token);
        }
    }

    public refreshToken(): Observable<{ token: string }> {
        return this.http.post<{ token: string }>(`${enviornment.apiUrl}/auth/refresh`, { withCredentials: true }).pipe(
            tap((response) => {
                this.handleAuth(response.token);
            })
        );
    }

    public register(data: RegisterData): Observable<{ token: string }> {
        return this.http.post<{ token: string }>(`${enviornment.apiUrl}/auth/register`, data, { withCredentials: true }).pipe(
            tap((response) => {
                this.handleAuth(response.token);
            })
        );
    }

    public login(data: LoginData): Observable<{ token: string }> {
        return this.http.post<{ token: string }>(`${enviornment.apiUrl}/auth/login`, data, { withCredentials: true }).pipe(
            tap((response) => {
                this.accessToken.set(response.token);
                if (isPlatformBrowser(this.platformId)) {
                    localStorage.setItem('token', response.token);
                }
            })
        );
    }

    public logout() :Observable<void> {
       return this.http.delete<void>(`${enviornment.apiUrl}/auth/logout`).pipe(
        tap(() => {
            this.accessToken.set(null);
            if (isPlatformBrowser(this.platformId)) {
                localStorage.removeItem('token');
            }
        })
       );
    }
}