import { Injectable, NgZone } from '@angular/core';
import { messaging } from '@nativescript/firebase/messaging';
import { Toasty } from '@triniwiz/nativescript-toasty';

@Injectable({ providedIn: 'root' })
export class FirebaseService {
  constructor(private zone: NgZone) {}

  init() {
    messaging.registerForPushNotifications().then(() => {
      messaging.getCurrentPushToken().then(token => {
        console.log("🔥 Firebase Token:", token);
      });

      messaging.addOnMessageReceivedCallback(message => {
        this.zone.run(() => {
          new Toasty({ text: `Notificación: ${message.body}` }).show();
        });
      });
    });
  }
}