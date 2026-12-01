import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder,ReactiveFormsModule,Validators } from '@angular/forms';
import { Router,RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { finalize } from 'rxjs';
import { AuthFacade } from '../../application/auth.facade';
import { I18nService } from '../../../core/i18n/i18n.service';
@Component({standalone:true,imports:[CommonModule,ReactiveFormsModule,RouterModule,IonicModule],template:`
<ion-content [fullscreen]="true">
  <div class="mobile-page" style="padding-top:72px">
    <div class="hero"><div style="font-size:2rem;font-weight:900">AgroLeak</div><p>Control de campo rápido, simple y conectado.</p></div>
    <div class="section-title">{{i18n.t('auth.login')}}</div>
    <div class="card">
      <form [formGroup]="form" (ngSubmit)="submit()" class="stack">
        <ion-input label="Correo" labelPlacement="stacked" fill="outline" type="email" formControlName="email"></ion-input>
        <ion-input label="Contraseña" labelPlacement="stacked" fill="outline" type="password" formControlName="password"></ion-input>
        @if(error){<div class="danger-box">{{error}}</div>}
        <ion-button class="big-action" expand="block" type="submit" [disabled]="form.invalid||loading">{{loading?'Ingresando...':'Ingresar'}}</ion-button>
        <ion-button fill="clear" routerLink="/register">Crear una cuenta</ion-button>
      </form>
    </div>
  </div>
</ion-content>`})
export class LoginPageComponent{
  loading=false;error='';form=this.fb.nonNullable.group({email:['maestro@agroleak.local',[Validators.required,Validators.email]],password:['AgroLeakDemo2026!',[Validators.required,Validators.minLength(8)]]});
  constructor(private fb:FormBuilder,private auth:AuthFacade,private router:Router,public i18n:I18nService){}
  submit(){if(this.form.invalid)return;this.loading=true;this.error='';this.auth.login(this.form.getRawValue()).pipe(finalize(()=>this.loading=false)).subscribe({next:()=>void this.router.navigate(['/app/home']),error:e=>this.error=e?.error?.message||'No se pudo iniciar sesión.'});}
}
