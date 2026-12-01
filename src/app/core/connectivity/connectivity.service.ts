import { Injectable, signal } from '@angular/core';
import { Network } from '@capacitor/network';
@Injectable({ providedIn: 'root' })
export class ConnectivityService {
  readonly online = signal(typeof navigator === 'undefined' ? true : navigator.onLine);
  private initialized = false;
  async initialize(): Promise<void> {
    if (this.initialized) return;
    this.initialized = true;
    try {
      const status = await Network.getStatus();
      this.online.set(status.connected);
      await Network.addListener('networkStatusChange', s => this.online.set(s.connected));
    } catch {
      window.addEventListener('online', () => this.online.set(true));
      window.addEventListener('offline', () => this.online.set(false));
    }
  }
}
