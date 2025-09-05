import { Component } from '@angular/core';
import * as Camera from '@nativescript/camera';
import { ImageSource } from '@nativescript/core';

@Component({
  selector: 'ns-camera',
  template: `
  <Button text="Tomar foto" (tap)="takePhoto()"></Button>
  <Image [src]="photo"></Image>
  `
})
export class CameraComponent {
  photo: ImageSource;

  async takePhoto() {
    const imageAsset = await Camera.takePicture();
    const source = new ImageSource();
    await source.fromAsset(imageAsset);
    this.photo = source;
  }
}