import { Injectable, signal } from '@angular/core';
import { tap } from 'rxjs';
import { AuthApi } from '../infrastructure/auth.api';
import { TokenStorage } from '../infrastructure/token.storage';
import { LoginRequest,RegisterRequest } from '../domain/model/auth.model';
import { User } from '../domain/model/user.model';
@Injectable({providedIn:'root'})
export class AuthFacade {
  readonly user=signal<User|null>(null);
  constructor(private api:AuthApi,private storage:TokenStorage){}
  login(r:LoginRequest){return this.api.login(r).pipe(tap(x=>{this.storage.setToken(x.accessToken);this.user.set(x.user)}));}
  register(r:RegisterRequest){return this.api.register(r);}
  refreshMe(){return this.api.me().pipe(tap(u=>this.user.set(u)));}
  async logout():Promise<void>{this.user.set(null);await this.storage.clear();}
}
