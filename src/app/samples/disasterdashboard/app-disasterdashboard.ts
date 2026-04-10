import { Component, AfterViewInit } from '@angular/core';
import { RouterLink } from '@angular/router';

declare var L: any;

@Component({
  selector: 'app-disasterdashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './app-disasterdashboard.html',
  styleUrl: './app-disasterdashboard.css'
})
export class DisasterDashboardComponent implements AfterViewInit {
  ngAfterViewInit() {
    this.initMap();
  }

  private initMap() {
    if (typeof L === 'undefined') return;
    
    var map = L.map('gis-map').setView([20.5, 84.0], 7);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors',
            maxZoom: 18
        }).addTo(map);

        // District headquarters with alert levels
        var districts = [
            { name: 'Puri',          lat: 19.81,  lng: 85.83, alert: 'orange', rainfall: '145mm', status: 'Heavy rain warning' },
            { name: 'Ganjam',        lat: 19.39,  lng: 84.68, alert: 'orange', rainfall: '132mm', status: 'Flood watch active' },
            { name: 'Khurda',        lat: 20.18,  lng: 85.62, alert: 'yellow', rainfall: '98mm',  status: 'Waterlogging advisory' },
            { name: 'Jagatsinghpur', lat: 20.26,  lng: 86.17, alert: 'red',    rainfall: '178mm', status: 'Flood warning - evacuate low-lying areas' },
            { name: 'Kendrapara',    lat: 20.50,  lng: 86.42, alert: 'red',    rainfall: '162mm', status: 'River above danger level' },
            { name: 'Balasore',      lat: 21.49,  lng: 86.93, alert: 'yellow', rainfall: '87mm',  status: 'Moderate rain expected' },
            { name: 'Bhadrak',       lat: 21.06,  lng: 86.52, alert: 'orange', rainfall: '120mm', status: 'Heavy rain alert' },
            { name: 'Cuttack',       lat: 20.46,  lng: 85.88, alert: 'yellow', rainfall: '92mm',  status: 'Mahanadi rising at Naraj' },
            { name: 'Mayurbhanj',    lat: 21.94,  lng: 86.73, alert: 'green',  rainfall: '45mm',  status: 'Normal' },
            { name: 'Jajpur',        lat: 20.85,  lng: 86.33, alert: 'yellow', rainfall: '88mm',  status: 'Baitarani rising' },
            { name: 'Bhubaneswar',   lat: 20.30,  lng: 85.82, alert: 'yellow', rainfall: '95mm',  status: 'Urban flood advisory' },
            { name: 'Sambalpur',     lat: 21.47,  lng: 83.97, alert: 'green',  rainfall: '35mm',  status: 'Normal' },
            { name: 'Koraput',       lat: 18.81,  lng: 82.71, alert: 'green',  rainfall: '28mm',  status: 'Normal' },
            { name: 'Berhampur',     lat: 19.31,  lng: 84.79, alert: 'yellow', rainfall: '78mm',  status: 'Rain advisory' },
            { name: 'Rourkela',      lat: 22.25,  lng: 84.88, alert: 'green',  rainfall: '22mm',  status: 'Normal' }
        ];

        var alertColors = {
            green:  '#38a169',
            yellow: '#d69e2e',
            orange: '#dd6b20',
            red:    '#e53e3e'
        };

        districts.forEach(function(d) {
            var color = (alertColors as any)[d.alert];
            var circle = L.circleMarker([d.lat, d.lng], {
                radius: d.alert === 'red' ? 14 : d.alert === 'orange' ? 12 : 10,
                fillColor: color,
                color: '#fff',
                weight: 2,
                opacity: 1,
                fillOpacity: 0.85
            }).addTo(map);

            circle.bindPopup(
                '<h4>' + d.name + '</h4>' +
                '<p><b>Rainfall:</b> ' + d.rainfall + '</p>' +
                '<p><b>Status:</b> ' + d.status + '</p>' +
                '<span class="alert-badge alert-' + d.alert + '">' + d.alert.toUpperCase() + ' ALERT</span>'
            );

            // Pulsing effect for red alerts
            if (d.alert === 'red') {
                L.circleMarker([d.lat, d.lng], {
                    radius: 20, fillColor: color, color: color,
                    weight: 1, opacity: 0.3, fillOpacity: 0.15
                }).addTo(map);
            }
        });

        // River monitoring stations
        var rivers = [
            { name: 'Mahanadi at Naraj',         lat: 20.47, lng: 85.80, level: '26.8m', danger: '26.41m', trend: 'Rising' },
            { name: 'Brahmani at Jenapur',        lat: 20.68, lng: 86.10, level: '21.2m', danger: '22.57m', trend: 'Stable' },
            { name: 'Baitarani at Akhuapada',     lat: 20.93, lng: 86.18, level: '17.5m', danger: '17.83m', trend: 'Rising' },
            { name: 'Subarnarekha at Rajghat',    lat: 21.53, lng: 87.08, level: '8.4m',  danger: '10.36m', trend: 'Falling' },
            { name: 'Rushikulya at Purushottampur',lat: 19.52, lng: 84.87, level: '9.1m',  danger: '10.50m', trend: 'Rising' }
        ];

        var riverIcon = L.divIcon({
            html: '<div style="background:#2b6cb0;color:#fff;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,0.3);">~</div>',
            className: '',
            iconSize: [28, 28],
            iconAnchor: [14, 14]
        });

        rivers.forEach(function(r) {
            L.marker([r.lat, r.lng], { icon: riverIcon }).addTo(map)
                .bindPopup(
                    '<h4>' + r.name + '</h4>' +
                    '<p><b>Current Level:</b> ' + r.level + '</p>' +
                    '<p><b>Danger Level:</b> ' + r.danger + '</p>' +
                    '<p><b>Trend:</b> <span style="color:' + (r.trend === 'Rising' ? '#e53e3e' : r.trend === 'Falling' ? '#38a169' : '#2b6cb0') + ';font-weight:600;">' + r.trend + '</span></p>'
                );
        });

        // Shelters (sample locations)
        var shelterIcon = L.divIcon({
            html: '<div style="background:#276749;color:#fff;width:24px;height:24px;border-radius:4px;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;border:2px solid #fff;box-shadow:0 2px 4px rgba(0,0,0,0.3);">S</div>',
            className: '',
            iconSize: [24, 24],
            iconAnchor: [12, 12]
        });

        var shelters = [
            { name: 'MPCS Astaranga',    lat: 19.98, lng: 86.29, cap: 2000, occ: 450 },
            { name: 'MPCS Erasama',       lat: 20.18, lng: 86.33, cap: 1500, occ: 1200 },
            { name: 'MPCS Krushnaprasad', lat: 19.70, lng: 85.76, cap: 1800, occ: 320 },
            { name: 'Flood Shelter Pattamundai', lat: 20.58, lng: 86.57, cap: 800, occ: 600 },
            { name: 'MPCS Rajnagar',      lat: 20.74, lng: 86.87, cap: 2500, occ: 1800 },
            { name: 'MPCS Paradip',       lat: 20.32, lng: 86.61, cap: 3000, occ: 2100 }
        ];

        shelters.forEach(function(s) {
            var pct = Math.round((s.occ / s.cap) * 100);
            var occColor = pct > 80 ? '#e53e3e' : pct > 50 ? '#d69e2e' : '#38a169';
            L.marker([s.lat, s.lng], { icon: shelterIcon }).addTo(map)
                .bindPopup(
                    '<h4>' + s.name + '</h4>' +
                    '<p><b>Capacity:</b> ' + s.cap + '</p>' +
                    '<p><b>Occupancy:</b> <span style="color:' + occColor + ';font-weight:600;">' + s.occ + ' (' + pct + '%)</span></p>'
                );
        });

        // Legend
        var legend = L.control({ position: 'bottomright' });
        legend.onAdd = function() {
            var div = L.DomUtil.create('div');
            div.style.cssText = 'background:#fff;padding:10px 14px;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.15);font-size:0.78rem;line-height:1.8;';
            div.innerHTML =
                '<b style="font-size:0.82rem;">Legend</b><br>' +
                '<span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:#38a169;margin-right:6px;vertical-align:middle;"></span>Normal<br>' +
                '<span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:#d69e2e;margin-right:6px;vertical-align:middle;"></span>Advisory<br>' +
                '<span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:#dd6b20;margin-right:6px;vertical-align:middle;"></span>Warning<br>' +
                '<span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:#e53e3e;margin-right:6px;vertical-align:middle;"></span>Danger<br>' +
                '<span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:#2b6cb0;margin-right:6px;vertical-align:middle;"></span>River Station<br>' +
                '<span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:#276749;margin-right:6px;vertical-align:middle;"></span>Shelter';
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


