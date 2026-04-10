import { Component, AfterViewInit } from '@angular/core';
import { RouterLink } from '@angular/router';

declare var L: any;

@Component({
  selector: 'app-disastershelters',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './app-disastershelters.html',
  styleUrl: './app-disastershelters.css'
})
export class DisasterSheltersComponent implements AfterViewInit {
  ngAfterViewInit() {
    this.initMap();
  }

  private initMap() {
    if (typeof L === 'undefined') return;
    
    var map = L.map('shelter-map').setView([20.3, 86.0], 8);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors',
            maxZoom: 18
        }).addTo(map);

        var shelters = [
            { name: 'MPCS Astaranga',          type: 'Cyclone', lat: 19.98, lng: 86.29, cap: 2000, occ: 450,  status: 'open',    block: 'Astaranga, Puri' },
            { name: 'MPCS Erasama',             type: 'Cyclone', lat: 20.18, lng: 86.33, cap: 1500, occ: 1200, status: 'open',    block: 'Erasama, Jagatsinghpur' },
            { name: 'MPCS Krushnaprasad',       type: 'Cyclone', lat: 19.70, lng: 85.76, cap: 1800, occ: 320,  status: 'open',    block: 'Krushnaprasad, Puri' },
            { name: 'Flood Shelter Pattamundai', type: 'Flood',   lat: 20.58, lng: 86.57, cap: 800,  occ: 600,  status: 'open',    block: 'Pattamundai, Kendrapara' },
            { name: 'MPCS Rajnagar',             type: 'Cyclone', lat: 20.74, lng: 86.87, cap: 2500, occ: 1800, status: 'open',    block: 'Rajnagar, Kendrapara' },
            { name: 'MPCS Paradip',              type: 'Cyclone', lat: 20.32, lng: 86.61, cap: 3000, occ: 2100, status: 'open',    block: 'Kujang, Jagatsinghpur' },
            { name: 'School Shelter Brahmagiri', type: 'School',  lat: 19.78, lng: 85.65, cap: 500,  occ: 0,    status: 'standby', block: 'Brahmagiri, Puri' },
            { name: 'MPCS Basudevpur',           type: 'Cyclone', lat: 21.12, lng: 86.73, cap: 1200, occ: 890,  status: 'open',    block: 'Basudevpur, Bhadrak' },
            { name: 'Flood Shelter Chandbali',   type: 'Flood',   lat: 20.77, lng: 86.74, cap: 600,  occ: 450,  status: 'open',    block: 'Chandbali, Bhadrak' },
            { name: 'MPCS Mahakalpada',          type: 'Cyclone', lat: 20.35, lng: 86.85, cap: 2200, occ: 1600, status: 'open',    block: 'Mahakalpada, Kendrapara' },
            { name: 'School Shelter Nimapara',   type: 'School',  lat: 20.05, lng: 85.97, cap: 400,  occ: 0,    status: 'standby', block: 'Nimapara, Puri' },
            { name: 'MPCS Gop',                  type: 'Cyclone', lat: 19.87, lng: 86.11, cap: 1000, occ: 230,  status: 'open',    block: 'Gop, Puri' },
            { name: 'Flood Shelter Marshaghai',  type: 'Flood',   lat: 20.45, lng: 86.45, cap: 700,  occ: 520,  status: 'open',    block: 'Marshaghai, Kendrapara' },
            { name: 'Community Shelter Balasore', type: 'Flood',  lat: 21.49, lng: 86.93, cap: 900,  occ: 0,    status: 'standby', block: 'Balasore Sadar' },
            { name: 'MPCS Ersama',               type: 'Cyclone', lat: 20.10, lng: 86.38, cap: 1800, occ: 1350, status: 'open',    block: 'Ersama, Jagatsinghpur' }
        ];

        var typeColors = { Cyclone: '#c05621', Flood: '#2b6cb0', School: '#276749' };
        var typeIcons = { Cyclone: 'C', Flood: 'F', School: 'S' };

        shelters.forEach(function(s) {
            var pct = Math.round((s.occ / s.cap) * 100);
            var occColor = pct > 80 ? '#e53e3e' : pct > 50 ? '#dd6b20' : pct > 0 ? '#38a169' : '#718096';
            var bgColor = (typeColors as any)[s.type];

            var icon = L.divIcon({
                html: '<div style="background:' + bgColor + ';color:#fff;width:30px;height:30px;border-radius:' + (s.type === 'School' ? '4px' : '50%') + ';display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,0.3);">' + (typeIcons as any)[s.type] + '</div>',
                className: '',
                iconSize: [30, 30],
                iconAnchor: [15, 15]
            });

            var barWidth = pct || 0;
            L.marker([s.lat, s.lng], { icon: icon }).addTo(map)
                .bindPopup(
                    '<div style="min-width:220px;">' +
                    '<h4 style="margin:0 0 2px;color:#7b341e;font-size:0.95rem;">' + s.name + '</h4>' +
                    '<p style="margin:2px 0;font-size:0.8rem;color:#718096;">' + s.block + ' | ' + s.type + ' Shelter</p>' +
                    '<div style="margin:8px 0;">' +
                        '<div style="display:flex;justify-content:space-between;font-size:0.8rem;margin-bottom:3px;"><span>Occupancy</span><span style="font-weight:700;color:' + occColor + ';">' + s.occ + '/' + s.cap + ' (' + pct + '%)</span></div>' +
                        '<div style="background:#e2e8f0;border-radius:4px;height:14px;overflow:hidden;">' +
                            '<div style="background:' + occColor + ';height:100%;width:' + barWidth + '%;border-radius:4px;transition:width 0.3s;"></div>' +
                        '</div>' +
                    '</div>' +
                    '<div style="display:inline-block;padding:2px 10px;border-radius:10px;font-size:0.75rem;font-weight:700;color:#fff;background:' + (s.status === 'open' ? '#38a169' : '#718096') + ';">' + s.status.toUpperCase() + '</div>' +
                    '</div>'
                );
        });

        // Legend
        var legend = L.control({ position: 'bottomright' });
        legend.onAdd = function() {
            var div = L.DomUtil.create('div');
            div.style.cssText = 'background:#fff;padding:10px 14px;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.15);font-size:0.78rem;line-height:1.9;';
            div.innerHTML =
                '<b style="font-size:0.82rem;">Shelter Types</b><br>' +
                '<span style="display:inline-block;width:14px;height:14px;border-radius:50%;background:#c05621;margin-right:6px;vertical-align:middle;"></span>Cyclone Shelter<br>' +
                '<span style="display:inline-block;width:14px;height:14px;border-radius:50%;background:#2b6cb0;margin-right:6px;vertical-align:middle;"></span>Flood Shelter<br>' +
                '<span style="display:inline-block;width:14px;height:14px;border-radius:3px;background:#276749;margin-right:6px;vertical-align:middle;"></span>School Shelter<br>' +
                '<hr style="margin:4px 0;border:none;border-top:1px solid #e2e8f0;">' +
                '<b>Occupancy</b><br>' +
                '<span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:#38a169;margin-right:6px;vertical-align:middle;"></span>&lt; 50%<br>' +
                '<span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:#dd6b20;margin-right:6px;vertical-align:middle;"></span>50-80%<br>' +
                '<span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:#e53e3e;margin-right:6px;vertical-align:middle;"></span>&gt; 80%';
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

