import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { TokenStorage } from './iam/infrastructure/token.storage';
import { ConnectivityService } from './core/connectivity/connectivity.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [IonicModule, RouterOutlet],
  template: `<ion-app><router-outlet /></ion-app>`
})
export class AppComponent implements OnInit {
  constructor(private readonly tokenStorage: TokenStorage, private readonly connectivity: ConnectivityService) {}
  async ngOnInit(): Promise<void> {
    await this.tokenStorage.hydrate();
    await this.connectivity.initialize();
  }
}
