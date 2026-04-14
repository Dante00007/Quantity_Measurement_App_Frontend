import { HttpClient } from "@angular/common/http";
import { inject, Injectable, signal } from "@angular/core";
import { AuthService } from "./auth.service";
import { MeasurementHistory } from "../model/measurementHistory.model";
import { Observable } from "rxjs";
import { enviornment } from "../../enviornment/enviornment";

@Injectable({providedIn: "root"})
export class UserService {
    http = inject(HttpClient);
    authService = inject(AuthService);

    getHistory(): Observable<MeasurementHistory[]> {
        const token = this.authService.accessToken();
        return this.http.get<MeasurementHistory[]>(`${enviornment.apiUrl}/user/history`);
    }
}