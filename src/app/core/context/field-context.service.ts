import { Injectable, signal } from '@angular/core';
export interface FieldContext { farmId?:string; farmName?:string; sectorId?:string; sectorName?:string; monitoringDeviceId?:string; valveDeviceId?:string; }
@Injectable({providedIn:'root'})
export class FieldContextService {
  private readonly key='agroleak.fieldContext';
  readonly context=signal<FieldContext>(this.read());
  update(value:Partial<FieldContext>):void { const next={...this.context(),...value}; this.context.set(next); localStorage.setItem(this.key,JSON.stringify(next)); }
  clear():void { this.context.set({}); localStorage.removeItem(this.key); }
  private read():FieldContext { try { return JSON.parse(localStorage.getItem(this.key)||'{}') as FieldContext; } catch { return {}; } }
}
