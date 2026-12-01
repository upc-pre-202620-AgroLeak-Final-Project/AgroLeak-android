import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
export type AppLanguage='es'|'en';
@Injectable({providedIn:'root'})
export class I18nService {
  private readonly dictionary=signal<Record<string,string>>({});
  readonly language=signal<AppLanguage>((localStorage.getItem('agroleak.lang') as AppLanguage)||environment.defaultLanguage);
  constructor(private http:HttpClient){this.load(this.language());}
  load(lang:AppLanguage):void{this.http.get<Record<string,string>>(`/assets/i18n/${lang}.json`).subscribe({next:d=>{this.language.set(lang);this.dictionary.set(d);localStorage.setItem('agroleak.lang',lang);document.documentElement.lang=lang;},error:()=>this.dictionary.set({})});}
  toggle():void{this.load(this.language()==='es'?'en':'es');}
  t(key:string):string{return this.dictionary()[key]??key;}
}
