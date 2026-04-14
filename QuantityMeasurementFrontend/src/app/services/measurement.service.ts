import { HttpClient, HttpParams } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Quantity } from "../model/quantity.model";
import { Observable } from "rxjs";
import { MeasurementResponse } from "../model/measurementResponse.model";
import { Arithmetic } from "../model/arithmetic.model";
import { enviornment } from "../../enviornment/enviornment";

@Injectable({
  providedIn: "root",
})
export class MeasurementService {
  http = inject(HttpClient);

  performConversion(data: Quantity, toUnit: string): Observable<MeasurementResponse> {
    const params = new HttpParams().set('toUnit', toUnit);

    return this.http.post<MeasurementResponse>(`${enviornment.apiUrl}/quantity/conversion`, data, { params });
  }

  performAddition(data: Arithmetic, toUnit: string): Observable<MeasurementResponse> {
    const params = new HttpParams().set('toUnit', toUnit);
    return this.http.post<MeasurementResponse>(`${enviornment.apiUrl}/quantity/addition`, data, { params });
  }

  performSubtraction(data: Arithmetic, toUnit: string): Observable<MeasurementResponse> {
    const params = new HttpParams().set('toUnit', toUnit);
    return this.http.post<MeasurementResponse>(`${enviornment.apiUrl}/quantity/subtraction`, data, { params });
  }

  performDivision(data: Arithmetic, toUnit: string): Observable<MeasurementResponse> {
    const params = new HttpParams().set('toUnit', toUnit);
    return this.http.post<MeasurementResponse>(`${enviornment.apiUrl}/quantity/division`, data, { params });
  }
}
