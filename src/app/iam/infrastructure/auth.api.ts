import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LoginRequest,LoginResponse,RegisterRequest } from '../domain/model/auth.model';
import { User } from '../domain/model/user.model';
@Injectable({providedIn:'root'})
export class AuthApi { private readonly b=`${environment.apiUrl}/iam`; constructor(private http:HttpClient){} login(r:LoginRequest):Observable<LoginResponse>{return this.http.post<LoginResponse>(`${this.b}/auth/login`,r)} register(r:RegisterRequest):Observable<User>{return this.http.post<User>(`${this.b}/auth/register`,r)} me(){return this.http.get<User>(`${this.b}/users/me`)} }
