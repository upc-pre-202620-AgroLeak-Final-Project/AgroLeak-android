import { Injectable, signal } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
@Injectable({providedIn:'root'})
export class TokenStorage {
  private readonly key='agroleak.accessToken';
  private readonly token=signal<string|null>(localStorage.getItem(this.key));
  async hydrate():Promise<void>{ try { const p=await Preferences.get({key:this.key}); if(p.value){this.token.set(p.value);localStorage.setItem(this.key,p.value);} } catch {} }
  getToken():string|null{return this.token();}
  hasToken():boolean{return !!this.token();}
  setToken(value:string):void{this.token.set(value);localStorage.setItem(this.key,value);void Preferences.set({key:this.key,value});}
  async clear():Promise<void>{this.token.set(null);localStorage.removeItem(this.key);try{await Preferences.remove({key:this.key});}catch{}}
}
