import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { ConnectivityService } from '../connectivity/connectivity.service';
import { I18nService } from '../i18n/i18n.service';

@Component({
  standalone: true,
  imports: [IonicModule, RouterModule],
  template: `
    @if (!connectivity.online()) { <div class="offline-banner">{{ i18n.t('common.offline') }}</div> }
    <ion-tabs>
      <ion-router-outlet></ion-router-outlet>
      <ion-tab-bar slot="bottom">
        <ion-tab-button tab="home" routerLink="/app/home"><span class="tab-icon">⌂</span><ion-label>{{i18n.t('tabs.home')}}</ion-label></ion-tab-button>
        <ion-tab-button tab="monitoring" routerLink="/app/monitoring"><span class="tab-icon">◉</span><ion-label>{{i18n.t('tabs.monitoring')}}</ion-label></ion-tab-button>
        <ion-tab-button tab="alerts" routerLink="/app/alerts"><span class="tab-icon">!</span><ion-label>{{i18n.t('tabs.alerts')}}</ion-label></ion-tab-button>
        <ion-tab-button tab="irrigation" routerLink="/app/irrigation"><span class="tab-icon">◒</span><ion-label>{{i18n.t('tabs.irrigation')}}</ion-label></ion-tab-button>
        <ion-tab-button tab="pests" routerLink="/app/pests"><span class="tab-icon">✦</span><ion-label>{{i18n.t('tabs.pests')}}</ion-label></ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>`
})
export class TabsShellComponent {
  constructor(public readonly connectivity: ConnectivityService, public readonly i18n: I18nService) {}
}
