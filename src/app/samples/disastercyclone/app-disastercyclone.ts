import { Component, AfterViewInit } from '@angular/core';
import { RouterLink } from '@angular/router';

declare var L: any;

@Component({
  selector: 'app-disastercyclone',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './app-disastercyclone.html',
  styleUrl: './app-disastercyclone.css'
})
export class DisasterCycloneComponent implements AfterViewInit {
  ngAfterViewInit() {
    this.initMap();
  }

  private initMap() {
    if (typeof L === 'undefined') return;
    
    var map = L.map('cyclone-map').setView([15.5, 86.0], 5);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors',
            maxZoom: 18
        }).addTo(map);

        // Simulated Cyclone Fani track (2019) - actual approximate path
        var faniTrack = [
            { lat:  6.0, lng: 90.0, date: 'Apr 26', cat: 'Depression',          wind:  45 },
            { lat:  8.0, lng: 89.0, date: 'Apr 27', cat: 'Deep Depression',     wind:  55 },
            { lat:  9.5, lng: 87.5, date: 'Apr 28', cat: 'Cyclonic Storm',      wind:  75 },
            { lat: 11.5, lng: 86.5, date: 'Apr 29', cat: 'Severe Cyclone',      wind: 110 },
            { lat: 13.0, lng: 85.8, date: 'Apr 30', cat: 'Very Severe Cyclone', wind: 145 },
            { lat: 15.0, lng: 85.2, date: 'May 01', cat: 'Extremely Severe',    wind: 175 },
            { lat: 17.5, lng: 84.8, date: 'May 02', cat: 'Extremely Severe',    wind: 185 },
            { lat: 19.8, lng: 85.5, date: 'May 03', cat: 'Extremely Severe',    wind: 175 },
            { lat: 20.3, lng: 85.8, date: 'May 03 (Landfall)', cat: 'Landfall - Puri', wind: 170 }
        ];

        // Draw track line
        var trackPoints = faniTrack.map(function(p) { return [p.lat, p.lng]; });
        L.polyline(trackPoints, {
            color: '#e53e3e',
            weight: 3,
            opacity: 0.8,
            dashArray: '8, 6'
        }).addTo(map);

        // Forecast cone (simplified)
        var conePoints = [
            [17.5, 83.5], [20.3, 85.8], [17.5, 87.0]
        ];
        L.polygon(conePoints, {
            color: '#dd6b20',
            fillColor: '#fbd38d',
            fillOpacity: 0.2,
            weight: 1,
            dashArray: '4,4'
        }).addTo(map);

        // Category colors
        function catColor(wind: any) {
            if (wind >= 170) return '#7b2d26';
            if (wind >= 130) return '#e53e3e';
            if (wind >= 90)  return '#dd6b20';
            if (wind >= 60)  return '#d69e2e';
            return '#718096';
        }

        // Track points with popups
        faniTrack.forEach(function(p, i) {
            var isLandfall = i === faniTrack.length - 1;
            var radius = isLandfall ? 12 : Math.max(5, p.wind / 20);
            var color = catColor(p.wind);

            var marker = L.circleMarker([p.lat, p.lng], {
                radius: radius,
                fillColor: color,
                color: '#fff',
                weight: 2,
                opacity: 1,
                fillOpacity: isLandfall ? 1 : 0.85
            }).addTo(map);

            marker.bindPopup(
                '<h4>' + (isLandfall ? 'LANDFALL' : 'Cyclone Fani') + '</h4>' +
                '<p><b>Date:</b> ' + p.date + '</p>' +
                '<p><b>Category:</b> ' + p.cat + '</p>' +
                '<p><b>Wind Speed:</b> <span style="color:' + color + ';font-weight:700;">' + p.wind + ' km/h</span></p>' +
                '<p><b>Position:</b> ' + p.lat.toFixed(1) + '°N, ' + p.lng.toFixed(1) + '°E</p>'
            );

            // Wind radius circles for major points
            if (p.wind >= 130) {
                L.circle([p.lat, p.lng], {
                    radius: p.wind * 400,
                    fillColor: color,
                    color: color,
                    fillOpacity: 0.08,
                    weight: 1,
                    dashArray: '3,3'
                }).addTo(map);
            }

            if (isLandfall) {
                marker.openPopup();
            }
        });

        // Odisha coastline cities
        var coastCities = [
            { name: 'Puri',          lat: 19.81, lng: 85.83 },
            { name: 'Bhubaneswar',   lat: 20.30, lng: 85.82 },
            { name: 'Paradip',       lat: 20.32, lng: 86.61 },
            { name: 'Gopalpur',      lat: 19.26, lng: 84.90 },
            { name: 'Chandbali',     lat: 20.77, lng: 86.74 },
            { name: 'Balasore',      lat: 21.49, lng: 86.93 }
        ];

        var cityIcon = L.divIcon({
            html: '<div style="background:#1a365d;color:#fff;padding:2px 8px;border-radius:4px;font-size:11px;font-weight:600;white-space:nowrap;box-shadow:0 1px 4px rgba(0,0,0,0.3);">&#9679;</div>',
            className: '',
            iconAnchor: [8, 8]
        });

        coastCities.forEach(function(c) {
            L.marker([c.lat, c.lng], { icon: L.divIcon({
                html: '<div style="background:#1a365d;color:#fff;padding:2px 8px;border-radius:4px;font-size:11px;font-weight:600;white-space:nowrap;box-shadow:0 1px 4px rgba(0,0,0,0.3);">' + c.name + '</div>',
                className: '',
                iconAnchor: [20, 8]
            })}).addTo(map);
        });

        // Legend
        var legend = L.control({ position: 'bottomright' });
        legend.onAdd = function() {
            var div = L.DomUtil.create('div');
            div.style.cssText = 'background:#fff;padding:10px 14px;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.15);font-size:0.78rem;line-height:1.9;';
            div.innerHTML =
                '<b style="font-size:0.82rem;">Cyclone Fani Track</b><br>' +
                '<span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:#718096;margin-right:6px;vertical-align:middle;"></span>Depression (&lt;60 km/h)<br>' +
                '<span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:#d69e2e;margin-right:6px;vertical-align:middle;"></span>Cyclonic Storm (60-90)<br>' +
                '<span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:#dd6b20;margin-right:6px;vertical-align:middle;"></span>Severe (90-130)<br>' +
                '<span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:#e53e3e;margin-right:6px;vertical-align:middle;"></span>Very Severe (130-170)<br>' +
                '<span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:#7b2d26;margin-right:6px;vertical-align:middle;"></span>Extremely Severe (170+)<br>' +
                '<span style="display:inline-block;width:20px;height:2px;background:#e53e3e;margin-right:6px;vertical-align:middle;border-top:2px dashed #e53e3e;"></span>Track Path';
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

