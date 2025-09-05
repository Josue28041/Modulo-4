import { Component } from '@angular/core';
import * as SocialShare from '@nativescript/social-share';
import { ImageSource } from '@nativescript/core';
import * as Camera from '@nativescript/camera';

@Component({
  selector: 'ns-social',
  template: `
  <Button text="Compartir texto" (tap)="shareText()"></Button>
  <Button text="Tomar foto y compartir" (tap)="sharePhoto()"></Button>
  `
})
export class SocialComponent {
  shareText() {
    SocialShare.shareText("Hola, compartido desde mi app 🎉");
  }

  async sharePhoto() {
    const imageAsset = await Camera.takePicture();
    const imageSource = new ImageSource();
    await imageSource.fromAsset(imageAsset);
    SocialShare.shareImage(imageSource, "Compartir foto");
  }
}