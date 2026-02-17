import { inject, Injectable } from '@angular/core';
import * as signalR from '@microsoft/signalr';
import { environment } from '../../environments/environment';
import { MatDialog } from '@angular/material/dialog';

@Injectable({
  providedIn: 'root',
})
export class SignalRService {
  private hubConnection: signalR.HubConnection | null = null;
  private connectionAttempts = 0;
  private readonly maxRetries = 5; // 🔄 Máximo de intentos de reconexión
  private readonly reconnectTimeout = 2000; // 🔄 Tiempo base de reconexión

  private readonly checkInterval = 60000; // ⏳ Verifica actividad cada 60s
  private lastActivityTime: number = Date.now();
  private activityIntervalId: any = null;
  private readonly resetActivityTimerBound: any;

  private readonly dialog = inject(MatDialog);

  constructor() {
    this.resetActivityTimerBound = this.resetActivityTimer.bind(this);
  }

  /** 🔹 Inicia la conexión con SignalR */
  public startConnection(): void {
    if (this.hubConnection) {
      return;
    }

    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl(environment.domain + environment.endPoinsCore.signalRHub, {
        skipNegotiation: true, // 🔥 Usa WebSockets directamente
        transport: signalR.HttpTransportType.WebSockets,
      })
      .configureLogging(signalR.LogLevel.Information)
      .withAutomaticReconnect([0, 2000, 5000, 10000]) // 🔄 Estrategia de reconexión
      .build();

    this.hubConnection
      .start()
      .then(() => {
        this.connectionAttempts = 0;
        this.startDetectingUserActivity();
      })
      .catch((err) => {
        console.error('⛔ Error en la conexión SignalR:', err);
        this.retryConnection();
      });

    this.hubConnection.onclose(() => {
      this.retryConnection();
    });
  }

  /** 🔹 Detiene la conexión de SignalR y limpia eventos */
  public stopConnection(): void {
    if (!this.hubConnection) {
      return;
    }

    console.log('🛑 Cerrando conexión SignalR...');

    this.hubConnection
      .stop()
      .then(() => console.log('✅ SignalR detenido correctamente.'))
      .catch((err) => console.error('⛔ Error al detener SignalR:', err))
      .finally(() => {
        this.stopDetectingUserActivity();
        this.hubConnection = null;
      });
  }

  /** 🔹 Maneja la reconexión automática con retrasos progresivos */
  private retryConnection(): void {
    if (this.connectionAttempts >= this.maxRetries) {
      console.error(
        '❌ No se pudo reconectar a SignalR después de múltiples intentos.'
      );
      return;
    }

    const delay = this.reconnectTimeout * Math.pow(2, this.connectionAttempts); // Retraso exponencial
    this.connectionAttempts++;

    console.log(`⏳ Intentando reconectar en ${delay / 1000} segundos...`);
    setTimeout(() => this.startConnection(), delay);
  }

  /** 🔹 Escucha evento 'SessionExpired' desde el servidor */
  public listenSessionExpired(callback: (message: string) => void): void {
    if (!this.hubConnection) {
      return;
    }

    this.hubConnection.on('SessionExpired', (message) => {
      callback(message);

      try {
        this.stopConnection();
        setTimeout(() => this.startConnection(), 3000);
      } catch (e) {
        console.log('error al expirar la sesion', e);
      }
    });
  }

  /** 🔹 Escucha evento 'UserDisconnected' desde el servidor */
  public listenUserDisconnected(
    callback: (connectionId: string) => void
  ): void {
    if (!this.hubConnection) {
      return;
    }
    this.hubConnection.on('UserDisconnected', callback);
  }

  /** 🔹 Inicia detección de actividad del usuario */
  private startDetectingUserActivity() {
    this.stopDetectingUserActivity();

    window.addEventListener('mousemove', this.resetActivityTimerBound);
    window.addEventListener('keydown', this.resetActivityTimerBound);
    window.addEventListener('click', this.resetActivityTimerBound);
    window.addEventListener('scroll', this.resetActivityTimerBound);

    this.activityIntervalId = setInterval(() => {
      const inactivityTime = Date.now() - this.lastActivityTime;

      if (inactivityTime >= this.checkInterval * 2) {
      }

      if (inactivityTime < this.checkInterval * 2) {
        this.reportUserActivity();
      }

    }, this.checkInterval);
  }

  /** 🔹 Detiene la detección de actividad del usuario */
  private stopDetectingUserActivity() {
    window.removeEventListener('mousemove', this.resetActivityTimerBound);
    window.removeEventListener('keydown', this.resetActivityTimerBound);
    window.removeEventListener('click', this.resetActivityTimerBound);
    window.removeEventListener('scroll', this.resetActivityTimerBound);

    if (this.activityIntervalId) {
      clearInterval(this.activityIntervalId);
      this.activityIntervalId = null;
    }
  }

  /** 🔹 Resetea el tiempo de última actividad y la reporta al servidor */
  private resetActivityTimer() {
    this.lastActivityTime = Date.now();
    this.reportUserActivity();
  }

  /** 🔹 Notifica al servidor que el usuario tuvo actividad */
  private reportUserActivity() {
    if (!this.hubConnection) {
      return;
    }
    this.hubConnection
      .invoke('UserActivityDetected')
      .catch((err) => console.error('⛔ Error enviando actividad:', err));
  }

}
