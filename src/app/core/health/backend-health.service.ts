import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
@Injectable({providedIn:'root'}) export class BackendHealthService { constructor(private http:HttpClient){} check(){ return this.http.get<{status:string}>(`${environment.backendUrl}/actuator/health`); } }
