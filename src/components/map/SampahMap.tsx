import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { LokasiTPA } from "@/types/sampah";
import { getStatusColor, getJenisColor, formatNumber, formatPercentage } from "@/data/lokasi-tpa";

interface SampahMapProps {
  data: LokasiTPA[];
  selectedKabupaten: string | null;
  onMarkerClick?: (tpa: LokasiTPA) => void;
}

// Custom marker icons berdasarkan status
const createCustomIcon = (tpa: LokasiTPA) => {
  const color = getStatusColor(tpa.status);
  const borderColor = tpa.status === "Aktif" ? "#16a34a" : 
                      tpa.status === "Hampir Penuh" ? "#d97706" :
                      tpa.status === "Penuh" ? "#dc2626" : "#4b5563";
  
  const iconSvg = tpa.jenisPengelolaan === "TPA 3R" 
    ? `<svg viewBox="0 0 24 24" fill="white" width="16" height="16"><path d="M7 19a2 2 0 0 0 4 0h-4zm6 0a2 2 0 0 0 4 0h-4zm-9-2h18v-2H4v2zm2-4h14v-2H6v2zm2-4h10V7H8v2z"/></svg>`
    : `<svg viewBox="0 0 24 24" fill="white" width="16" height="16"><path d="M3 6l3 18h12l3-18H3zm16.5 2l-2.25 13.5h-10.5L4.5 8h15z"/><path d="M6 4V3c0-.55.45-1 1-1h10c.55 0 1 .45 1 1v1"/></svg>`;
  
  return L.divIcon({
    className: "custom-tpa-marker",
    html: `
      <div style="
        width: 36px;
        height: 36px;
        background: linear-gradient(135deg, ${color} 0%, ${borderColor} 100%);
        border: 3px solid white;
        border-radius: 50% 50% 50% 0;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        transform: rotate(-45deg);
      ">
        <div style="transform: rotate(45deg); display: flex; align-items: center; justify-content: center;">
          ${iconSvg}
        </div>
      </div>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 36],
    popupAnchor: [0, -36],
  });
};

export function SampahMap({ data, selectedKabupaten, onMarkerClick }: SampahMapProps) {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<L.LayerGroup | null>(null);

  // Initialize map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [-6.9175, 107.6191],
      zoom: 9,
      scrollWheelZoom: true,
      zoomControl: true,
    });

    // OpenStreetMap tile layer (gratis, tanpa API key)
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 18,
    }).addTo(map);

    markersRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Update markers
  useEffect(() => {
    if (!mapRef.current || !markersRef.current) return;

    markersRef.current.clearLayers();

    const filteredData = (!selectedKabupaten || selectedKabupaten === "all")
      ? data
      : data.filter((item) => item.kabupaten === selectedKabupaten);

    filteredData.forEach((tpa) => {
      const marker = L.marker([tpa.lat, tpa.lng], {
        icon: createCustomIcon(tpa),
      });

      // Popup content dengan informasi lengkap
      const popupContent = `
        <div style="min-width: 280px; font-family: system-ui, sans-serif; padding: 4px;">
          <div style="border-bottom: 2px solid ${getStatusColor(tpa.status)}; padding-bottom: 10px; margin-bottom: 10px;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px;">
              <span style="
                font-size: 10px;
                font-weight: 600;
                padding: 2px 8px;
                border-radius: 9999px;
                color: white;
                background: ${getJenisColor(tpa.jenisPengelolaan)};
              ">${tpa.jenisPengelolaan}</span>
              <span style="
                font-size: 10px;
                font-weight: 600;
                padding: 2px 8px;
                border-radius: 9999px;
                color: white;
                background: ${getStatusColor(tpa.status)};
              ">${tpa.status}</span>
            </div>
            <h3 style="margin: 8px 0 2px; font-size: 16px; font-weight: 700; color: #1f2937;">
              ${tpa.namaTPA}
            </h3>
            <p style="margin: 0; font-size: 12px; color: #6b7280;">
              📍 ${tpa.alamat}
            </p>
            <p style="margin: 2px 0 0; font-size: 11px; color: #9ca3af;">
              ${tpa.kabupaten}
            </p>
          </div>
          
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 10px;">
            <div style="background: #f3f4f6; padding: 8px; border-radius: 8px;">
              <p style="margin: 0; font-size: 10px; color: #6b7280;">Kapasitas</p>
              <p style="margin: 0; font-size: 14px; font-weight: 700; color: #1f2937;">${formatNumber(tpa.kapasitas)} ton/hari</p>
            </div>
            <div style="background: #f3f4f6; padding: 8px; border-radius: 8px;">
              <p style="margin: 0; font-size: 10px; color: #6b7280;">Luas Area</p>
              <p style="margin: 0; font-size: 14px; font-weight: 700; color: #1f2937;">${tpa.luasArea} Ha</p>
            </div>
          </div>
          
          <div style="margin-bottom: 10px;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
              <span style="font-size: 11px; color: #6b7280;">Kapasitas Terpakai</span>
              <span style="font-size: 11px; font-weight: 600; color: ${getStatusColor(tpa.status)};">${formatPercentage(tpa.kapasitasTerpakai)}</span>
            </div>
            <div style="background: #e5e7eb; border-radius: 9999px; height: 8px; overflow: hidden;">
              <div style="
                background: ${getStatusColor(tpa.status)};
                height: 100%;
                width: ${Math.min(100, tpa.kapasitasTerpakai)}%;
                border-radius: 9999px;
                transition: width 0.3s;
              "></div>
            </div>
          </div>
          
          <div style="font-size: 11px; color: #374151; margin-bottom: 8px;">
            <p style="margin: 4px 0;"><strong>📅 Beroperasi sejak:</strong> ${tpa.tahunOperasi}</p>
            <p style="margin: 4px 0;"><strong>⏰ Jam Operasional:</strong> ${tpa.jamOperasional}</p>
            <p style="margin: 4px 0;"><strong>📞 Kontak:</strong> ${tpa.kontakPengelola}</p>
          </div>
          
          <div style="border-top: 1px solid #e5e7eb; padding-top: 8px;">
            <p style="margin: 0 0 4px; font-size: 10px; font-weight: 600; color: #6b7280;">FASILITAS:</p>
            <div style="display: flex; flex-wrap: wrap; gap: 4px;">
              ${tpa.fasilitas.map(f => `
                <span style="
                  font-size: 9px;
                  padding: 2px 6px;
                  background: #dbeafe;
                  color: #1d4ed8;
                  border-radius: 4px;
                ">${f}</span>
              `).join('')}
            </div>
          </div>
        </div>
      `;

      marker.bindPopup(popupContent, {
        maxWidth: 320,
        className: "tpa-popup"
      });
      
      marker.on("click", () => {
        onMarkerClick?.(tpa);
      });

      markersRef.current?.addLayer(marker);
    });

    // Adjust map view
    if (selectedKabupaten && selectedKabupaten !== "all" && filteredData.length > 0) {
      const avgLat = filteredData.reduce((sum, item) => sum + item.lat, 0) / filteredData.length;
      const avgLng = filteredData.reduce((sum, item) => sum + item.lng, 0) / filteredData.length;
      mapRef.current.flyTo([avgLat, avgLng], 11, { duration: 1 });
    } else {
      mapRef.current.flyTo([-6.9175, 107.6191], 9, { duration: 1 });
    }
  }, [data, selectedKabupaten, onMarkerClick]);

  return (
    <div className="h-full w-full relative rounded-xl overflow-hidden shadow-lg">
      <div ref={mapContainerRef} className="h-full w-full" />
      
      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg z-[1000]">
        <h4 className="text-xs font-semibold text-gray-800 mb-2">Status TPA</h4>
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-green-500 border-2 border-white shadow" />
            <span className="text-xs text-gray-600">Aktif</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-amber-500 border-2 border-white shadow" />
            <span className="text-xs text-gray-600">Hampir Penuh</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-red-500 border-2 border-white shadow" />
            <span className="text-xs text-gray-600">Penuh</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-gray-500 border-2 border-white shadow" />
            <span className="text-xs text-gray-600">Dalam Perbaikan</span>
          </div>
        </div>
        <div className="mt-3 pt-2 border-t border-gray-200">
          <h4 className="text-xs font-semibold text-gray-800 mb-2">Jenis Pengelolaan</h4>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-blue-500" />
              <span className="text-[10px] text-gray-600">Sanitary Landfill</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-purple-500" />
              <span className="text-[10px] text-gray-600">Controlled Landfill</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-green-500" />
              <span className="text-[10px] text-gray-600">TPA 3R</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-red-500" />
              <span className="text-[10px] text-gray-600">Open Dumping</span>
            </div>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg px-3 py-2 shadow-lg z-[1000]">
        <p className="text-xs text-gray-600">
          <span className="font-semibold text-primary">{data.length}</span> lokasi TPA
        </p>
      </div>
    </div>
  );
}
