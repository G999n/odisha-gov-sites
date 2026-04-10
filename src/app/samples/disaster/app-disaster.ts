import { Component, AfterViewInit } from '@angular/core';
import { RouterLink } from '@angular/router';

declare var L: any;

@Component({
  selector: 'app-disaster',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './app-disaster.html',
  styleUrl: './app-disaster.css'
})
export class DisasterComponent implements AfterViewInit {
  ngAfterViewInit() {
    this.initMap();
  }

  private initMap() {
    if (typeof L === 'undefined') return;
    
    var map = L.map('overview-map').setView([20.5, 84.0], 7);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors',
            maxZoom: 18
        }).addTo(map);

        var districts = [
            { name: 'Bhubaneswar', lat: 20.30, lng: 85.82, alert: 'yellow', info: 'Urban flood advisory' },
            { name: 'Puri',        lat: 19.81, lng: 85.83, alert: 'orange', info: 'Heavy rain warning' },
            { name: 'Cuttack',     lat: 20.46, lng: 85.88, alert: 'yellow', info: 'Mahanadi rising' },
            { name: 'Jagatsinghpur',lat:20.26, lng: 86.17, alert: 'red',    info: 'Flood warning active' },
            { name: 'Kendrapara',  lat: 20.50, lng: 86.42, alert: 'red',    info: 'Above danger level' },
            { name: 'Ganjam',      lat: 19.39, lng: 84.68, alert: 'orange', info: 'Flood watch' },
            { name: 'Bhadrak',     lat: 21.06, lng: 86.52, alert: 'orange', info: 'Heavy rain' },
            { name: 'Balasore',    lat: 21.49, lng: 86.93, alert: 'yellow', info: 'Moderate rain' },
            { name: 'Sambalpur',   lat: 21.47, lng: 83.97, alert: 'green',  info: 'Normal' },
            { name: 'Koraput',     lat: 18.81, lng: 82.71, alert: 'green',  info: 'Normal' },
            { name: 'Mayurbhanj',  lat: 21.94, lng: 86.73, alert: 'green',  info: 'Normal' },
            { name: 'Rourkela',    lat: 22.25, lng: 84.88, alert: 'green',  info: 'Normal' },
            { name: 'Angul',       lat: 20.84, lng: 85.10, alert: 'green',  info: 'Normal' },
            { name: 'Dhenkanal',   lat: 20.67, lng: 85.60, alert: 'green',  info: 'Normal' },
            { name: 'Sundargarh',  lat: 22.12, lng: 84.04, alert: 'green',  info: 'Normal' }
        ];

        var colors = { green: '#38a169', yellow: '#d69e2e', orange: '#dd6b20', red: '#e53e3e' };

        districts.forEach(function(d) {
            L.circleMarker([d.lat, d.lng], {
                radius: d.alert === 'red' ? 13 : d.alert === 'orange' ? 11 : 9,
                fillColor: (colors as any)[d.alert], color: '#fff', weight: 2,
                opacity: 1, fillOpacity: 0.85
            }).addTo(map).bindPopup('<b>' + d.name + '</b><br>' + d.info);

            if (d.alert === 'red') {
                L.circleMarker([d.lat, d.lng], {
                    radius: 20, fillColor: (colors as any)[d.alert], color: (colors as any)[d.alert],
                    weight: 1, opacity: 0.3, fillOpacity: 0.15
                }).addTo(map);
            }
        });

        var legend = L.control({ position: 'bottomright' });
        legend.onAdd = function() {
            var div = L.DomUtil.create('div');
            div.style.cssText = 'background:#fff;padding:8px 12px;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.15);font-size:0.78rem;line-height:1.8;';
            div.innerHTML = '<b>Alert Level</b><br>' +
                '<span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#38a169;margin-right:5px;"></span>Normal<br>' +
                '<span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#d69e2e;margin-right:5px;"></span>Advisory<br>' +
                '<span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#dd6b20;margin-right:5px;"></span>Warning<br>' +
                '<span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#e53e3e;margin-right:5px;"></span>Danger';
            return div;
        };
        legend.addTo(map);
    
    setTimeout(() => {
        if (typeof map !== 'undefined') {
            map.invalidateSize();
        }
    }, 100);
  }
}

