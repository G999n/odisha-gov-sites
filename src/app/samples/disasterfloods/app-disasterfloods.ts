import { Component, AfterViewInit } from '@angular/core';
import { RouterLink } from '@angular/router';

declare var L: any;

@Component({
  selector: 'app-disasterfloods',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './app-disasterfloods.html',
  styleUrl: './app-disasterfloods.css'
})
export class DisasterFloodsComponent implements AfterViewInit {
  ngAfterViewInit() {
    this.initMap();
  }

  private initMap() {
    if (typeof L === 'undefined') return;
    
    var map = L.map('flood-map').setView([20.5, 84.5], 7);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors',
            maxZoom: 18
        }).addTo(map);

        // River stations with current data
        var stations = [
            { name: 'Mahanadi at Naraj',           river: 'Mahanadi',     lat: 20.47,  lng: 85.80, level: 26.8,  danger: 26.41, warning: 25.60, status: 'danger' },
            { name: 'Mahanadi at Mundali',          river: 'Mahanadi',     lat: 20.40,  lng: 85.79, level: 25.3,  danger: 26.00, warning: 25.00, status: 'warning' },
            { name: 'Brahmani at Jenapur',          river: 'Brahmani',     lat: 20.68,  lng: 86.10, level: 21.2,  danger: 22.57, warning: 21.50, status: 'warning' },
            { name: 'Baitarani at Akhuapada',       river: 'Baitarani',    lat: 20.93,  lng: 86.18, level: 17.5,  danger: 17.83, warning: 16.90, status: 'warning' },
            { name: 'Subarnarekha at Rajghat',      river: 'Subarnarekha', lat: 21.53,  lng: 87.08, level: 8.4,   danger: 10.36, warning: 9.50,  status: 'normal' },
            { name: 'Rushikulya at Purushottampur',  river: 'Rushikulya',   lat: 19.52,  lng: 84.87, level: 9.1,   danger: 10.50, warning: 9.80,  status: 'normal' },
            { name: 'Budhabalanga at Berhampore',    river: 'Budhabalanga', lat: 21.77,  lng: 86.77, level: 7.8,   danger: 9.20,  warning: 8.50,  status: 'normal' },
            { name: 'Mahanadi at Hirakud',           river: 'Mahanadi',     lat: 21.52,  lng: 83.87, level: 192.5, danger: 195.0, warning: 193.0, status: 'normal' },
            { name: 'Brahmani at Rengali',           river: 'Brahmani',     lat: 21.62,  lng: 84.05, level: 120.3, danger: 123.0, warning: 121.5, status: 'normal' }
        ];

        var statusColors = { danger: '#e53e3e', warning: '#dd6b20', normal: '#38a169' };
        var statusLabels = { danger: 'ABOVE DANGER', warning: 'WARNING', normal: 'NORMAL' };

        stations.forEach(function(s) {
            var color = (statusColors as any)[s.status];
            var pct = Math.min(((s.level - s.warning) / (s.danger - s.warning)) * 100, 100);
            if (s.status === 'normal') pct = Math.max(0, (s.level / s.warning) * 60);

            var icon = L.divIcon({
                html: '<div style="position:relative;">' +
                    '<div style="background:' + color + ';color:#fff;width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:700;border:3px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,0.3);">~</div>' +
                    (s.status !== 'normal' ? '<div style="position:absolute;top:-8px;right:-8px;background:#fff;color:' + color + ';font-size:9px;font-weight:800;padding:1px 4px;border-radius:3px;box-shadow:0 1px 3px rgba(0,0,0,0.2);">!</div>' : '') +
                    '</div>',
                className: '',
                iconSize: [32, 32],
                iconAnchor: [16, 16]
            });

            L.marker([s.lat, s.lng], { icon: icon }).addTo(map)
                .bindPopup(
                    '<div style="min-width:200px;">' +
                    '<h4 style="margin:0 0 4px;color:#7b341e;font-size:0.95rem;">' + s.name + '</h4>' +
                    '<p style="margin:2px 0;font-size:0.82rem;color:#718096;"><b>River:</b> ' + s.river + '</p>' +
                    '<div style="margin:8px 0;background:#e2e8f0;border-radius:4px;height:20px;position:relative;overflow:hidden;">' +
                        '<div style="background:' + color + ';height:100%;width:' + Math.min(pct, 100) + '%;border-radius:4px;transition:width 0.3s;"></div>' +
                    '</div>' +
                    '<p style="margin:2px 0;font-size:0.85rem;"><b>Current:</b> <span style="color:' + color + ';font-weight:700;">' + s.level + 'm</span></p>' +
                    '<p style="margin:2px 0;font-size:0.85rem;"><b>Warning:</b> ' + s.warning + 'm</p>' +
                    '<p style="margin:2px 0;font-size:0.85rem;"><b>Danger:</b> ' + s.danger + 'm</p>' +
                    '<div style="margin-top:6px;display:inline-block;padding:2px 10px;border-radius:10px;font-size:0.75rem;font-weight:700;color:#fff;background:' + color + ';">' + (statusLabels as any)[s.status] + '</div>' +
                    '</div>'
                );

            // Pulse ring for danger stations
            if (s.status === 'danger') {
                L.circleMarker([s.lat, s.lng], {
                    radius: 22, fillColor: color, color: color,
                    weight: 1, opacity: 0.3, fillOpacity: 0.12
                }).addTo(map);
            }
        });

        // Approximate river paths (simplified polylines)
        var rivers = [
            { name: 'Mahanadi', color: '#2b6cb0', path: [[21.52,83.87],[21.30,84.20],[20.80,84.80],[20.47,85.80],[20.35,86.45]] },
            { name: 'Brahmani', color: '#3182ce', path: [[21.62,84.05],[21.30,84.80],[20.90,85.50],[20.68,86.10],[20.50,86.60]] },
            { name: 'Baitarani', color: '#4299e1', path: [[21.80,85.50],[21.30,85.80],[20.93,86.18],[20.70,86.70]] },
            { name: 'Subarnarekha', color: '#63b3ed', path: [[22.50,86.00],[22.00,86.50],[21.53,87.08]] }
        ];

        rivers.forEach(function(r) {
            L.polyline(r.path, { color: r.color, weight: 3, opacity: 0.6 }).addTo(map)
                .bindTooltip(r.name, { permanent: false, direction: 'center', className: '' });
        });

        // Legend
        var legend = L.control({ position: 'bottomright' });
        legend.onAdd = function() {
            var div = L.DomUtil.create('div');
            div.style.cssText = 'background:#fff;padding:10px 14px;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.15);font-size:0.78rem;line-height:1.9;';
            div.innerHTML =
                '<b style="font-size:0.82rem;">River Level Status</b><br>' +
                '<span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:#38a169;margin-right:6px;vertical-align:middle;"></span>Normal<br>' +
                '<span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:#dd6b20;margin-right:6px;vertical-align:middle;"></span>Warning Level<br>' +
                '<span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:#e53e3e;margin-right:6px;vertical-align:middle;"></span>Above Danger<br>' +
                '<span style="display:inline-block;width:20px;height:3px;background:#2b6cb0;margin-right:6px;vertical-align:middle;"></span>River Path';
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

