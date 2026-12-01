import { Injectable } from '@angular/core';
@Injectable({ providedIn:'root' })
export class CacheService {
  set<T>(key:string,value:T):void { try { localStorage.setItem(`agroleak.cache.${key}`,JSON.stringify({at:new Date().toISOString(),value})); } catch {} }
  get<T>(key:string):T|null { try { const raw=localStorage.getItem(`agroleak.cache.${key}`); return raw ? (JSON.parse(raw).value as T) : null; } catch { return null; } }
}
