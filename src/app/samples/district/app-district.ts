import { Component, AfterViewInit } from '@angular/core';
import { RouterLink } from '@angular/router';

declare var L: any;

@Component({
  selector: 'app-district',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './app-district.html',
  styleUrl: './app-district.css'
})
export class DistrictComponent implements AfterViewInit {
  ngAfterViewInit() {
    this.initMap();
  }

  private initMap() {
    if (typeof L === 'undefined') {
        console.error('Leaflet is not loaded');
        return;
    }

    const map = L.map('puri-district-map').setView([19.88, 85.85], 9);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18
    }).addTo(map);

    // Custom icons
    const cityIcon = L.divIcon({ className: '', html: '<div style="background:#e53e3e;color:#fff;border-radius:50%;width:28px;height:28px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,0.4);">P</div>', iconSize: [28,28], iconAnchor: [14,14] });
    const templeIcon = L.divIcon({ className: '', html: '<div style="background:#d4a017;color:#fff;border-radius:50%;width:26px;height:26px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,0.4);">&#9883;</div>', iconSize: [26,26], iconAnchor: [13,13] });
    const blockIcon = L.divIcon({ className: '', html: '<div style="background:#2b6cb0;color:#fff;border-radius:50%;width:20px;height:20px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:9px;border:2px solid #fff;box-shadow:0 2px 4px rgba(0,0,0,0.3);">B</div>', iconSize: [20,20], iconAnchor: [10,10] });
    const lakeIcon = L.divIcon({ className: '', html: '<div style="background:#3182ce;color:#fff;border-radius:50%;width:24px;height:24px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,0.4);">&#126;</div>', iconSize: [24,24], iconAnchor: [12,12] });

    // Puri city
    L.marker([19.8135, 85.8312], {icon: cityIcon}).addTo(map).bindPopup('<strong>Puri City</strong><br>District Headquarters');

    // Landmarks
    L.marker([19.8048, 85.8183], {icon: templeIcon}).addTo(map).bindPopup('<strong>Jagannath Temple</strong><br>One of the Char Dham');
    L.marker([19.8876, 86.0945], {icon: templeIcon}).addTo(map).bindPopup('<strong>Konark Sun Temple</strong><br>UNESCO World Heritage Site');
    L.marker([19.7200, 85.4200], {icon: lakeIcon}).addTo(map).bindPopup('<strong>Chilika Lake</strong><br>Asia\'s Largest Brackish Water Lagoon');

    // Block headquarters
    const blocks: [number, number, string][] = [
      [20.0540, 85.9610, 'Nimapara'],
      [20.1167, 85.8333, 'Pipili'],
      [19.8000, 85.6333, 'Brahmagiri'],
      [19.6833, 85.7500, 'Krushnaprasad'],
      [19.8833, 86.0833, 'Gop'],
      [19.9833, 86.1833, 'Kakatpur'],
      [19.9833, 86.2833, 'Astaranga'],
      [19.9667, 85.8833, 'Satyabadi'],
      [20.1000, 85.9167, 'Delang'],
      [20.1500, 85.8500, 'Kanas'],
      [19.8135, 85.8312, 'Puri Sadar']
    ];
    blocks.forEach((b) => {
      L.marker([b[0], b[1]], {icon: blockIcon}).addTo(map).bindPopup('<strong>' + b[2] + '</strong><br>Block HQ');
    });

    // Approximate district boundary polygon
    L.polygon([
      [20.20, 85.60], [20.20, 85.80], [20.18, 86.00],
      [20.10, 86.20], [20.00, 86.35], [19.90, 86.40],
      [19.75, 86.30], [19.60, 86.10], [19.55, 85.90],
      [19.58, 85.70], [19.65, 85.50], [19.75, 85.35],
      [19.90, 85.40], [20.05, 85.50], [20.15, 85.55]
    ], {
      color: '#2b6cb0',
      weight: 2,
      fillColor: '#2b6cb0',
      fillOpacity: 0.08,
      dashArray: '6,4'
    }).addTo(map).bindPopup('<strong>Puri District</strong><br>Area: 3,479 sq km');

    // Fix for map not loading properly in some cases
    setTimeout(() => {
        map.invalidateSize();
    }, 100);
  }
}
