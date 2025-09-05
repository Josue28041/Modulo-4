import { Component } from '@angular/core';
import { registerElement } from '@nativescript/angular';
import { MapView, Marker } from 'nativescript-google-maps-sdk';

registerElement('MapView', () => MapView);

@Component({
  selector: 'ns-maps',
  template: `<MapView (mapReady)="onMapReady($event)"></MapView>`
})
export class MapsComponent {
  onMapReady(event) {
    const map: MapView = event.object;
    const marker = new Marker();
    marker.position = { lat: 14.0723, lng: -87.1921 };
    marker.title = "Hotel Velaris";
    map.addMarker(marker);
  }
}