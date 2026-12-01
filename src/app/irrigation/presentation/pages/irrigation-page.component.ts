import { Component,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule,AlertController,ToastController } from '@ionic/angular';
import { IrrigationApi } from '../../infrastructure/irrigation.api';
import { FieldContextService } from '../../../core/context/field-context.service';
import { ModeResponse,OperationMode,ValveAction,ValveCommand } from '../../domain/model/irrigation.model';
@Component({standalone:true,imports:[CommonModule,IonicModule],template:`<ion-header><ion-toolbar><ion-title>Riego</ion-title></ion-toolbar></ion-header><ion-content><div class="mobile-page stack">
<div class="hero"><small style="opacity:.75">{{ctx.context().farmName||'AgroLeak'}}</small><h2>{{ctx.context().sectorName||'Control de riego'}}</h2><p>Control manual del actuador con confirmación del nodo IoT.</p></div>
@if(!ctx.context().valveDeviceId){<div class="warning-box">Este sector no tiene un nodo de control asociado. Selecciona otro sector desde Fundo y sector.</div>}@else{
<div class="card"><div class="row-between"><div><span class="metric-label">Estado del último comando</span><div style="font-size:1.25rem;font-weight:900">{{commandLabel}}</div></div><ion-chip [color]="latest?.status==='CONFIRMED'?'success':latest?.status==='FAILED'?'danger':'warning'">{{latest?.status||'SIN DATOS'}}</ion-chip></div>@if(latest?.status==='PENDING'){<p class="muted compact">La solicitud fue enviada. La acción solo se considera realizada cuando el nodo IoT la confirme.</p>}</div>
<div class="card"><b>Modo de operación</b><p class="muted">Para esta versión, la operación disponible es monitoreo o control manual. La automatización autónoma queda fuera del alcance de la pre-final.</p><ion-segment [value]="safeMode" (ionChange)="changeMode($any($event.detail.value))"><ion-segment-button value="MONITOR_ONLY">Solo monitoreo</ion-segment-button><ion-segment-button value="MANUAL">Manual</ion-segment-button></ion-segment></div>
<div class="card"><div class="section-title" style="margin-top:0">Acciones rápidas</div><ion-button class="big-action" expand="block" color="success" [disabled]="latest?.status==='PENDING'" (click)="request('OPEN')">ABRIR VÁLVULA</ion-button><ion-button class="big-action" expand="block" color="danger" [disabled]="latest?.status==='PENDING'" (click)="request('CLOSE')">CERRAR VÁLVULA</ion-button><small class="muted">La app solicita la acción; el dispositivo de campo debe confirmarla.</small></div>
}
</div></ion-content>`})
export class IrrigationPageComponent implements OnInit{
  latest:ValveCommand|null=null;mode:ModeResponse|null=null;
  constructor(private api:IrrigationApi,public ctx:FieldContextService,private alerts:AlertController,private toast:ToastController){}
  ngOnInit(){this.load()}
  get commandLabel(){if(!this.latest)return 'Sin comandos';const action=this.latest.action==='OPEN'?'Apertura':'Cierre';return this.latest.status==='PENDING'?`${action} solicitada`:this.latest.status==='CONFIRMED'?`${action} confirmada`:`${action} fallida`;}
  get safeMode(): 'MONITOR_ONLY'|'MANUAL' {return this.mode?.mode==='MONITOR_ONLY'?'MONITOR_ONLY':'MANUAL';}
  load(){const id=this.ctx.context().valveDeviceId;if(!id)return;this.api.latest(id).subscribe(x=>this.latest=x);this.api.mode(id).subscribe(x=>this.mode=x)}
  async request(action:ValveAction){const id=this.ctx.context().valveDeviceId;if(!id)return;const modal=await this.alerts.create({header:`${action==='CLOSE'?'Cerrar':'Abrir'} válvula`,message:`Se enviará una solicitud al nodo del sector ${this.ctx.context().sectorName||''}. La app esperará la confirmación real del actuador.`,buttons:[{text:'Cancelar',role:'cancel'},{text:'Confirmar',role:'confirm',handler:()=>this.api.command(id,action).subscribe({next:x=>{this.latest=x;void this.showToast('Comando solicitado. Esperando confirmación del nodo IoT.')},error:()=>void this.showToast('No se pudo solicitar la acción.')})}]});await modal.present()}
  changeMode(value:'MONITOR_ONLY'|'MANUAL'){const id=this.ctx.context().valveDeviceId;if(!id)return;this.api.setMode(id,value as OperationMode).subscribe(x=>this.mode=x)}
  private async showToast(message:string){const t=await this.toast.create({message,duration:2600,position:'bottom'});await t.present()}
}
