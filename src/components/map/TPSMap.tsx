import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { KecamatanSummary } from "@/types/tps";
import { formatPercentage } from "@/utils/sample-data";

interface TPSMapProps {
  data: KecamatanSummary[];
  selectedKabupaten: string | null;
  onMarkerClick?: (kecamatan: KecamatanSummary) => void;
}

// Custom marker icons
const createCustomIcon = (isGood: boolean, size: number = 30) => {
  const color = isGood ? "#22c55e" : "#ef4444";
  const borderColor = isGood ? "#16a34a" : "#dc2626";
  
  return L.divIcon({
    className: "custom-marker",
    html: `
      <div style="
        width: ${size}px;
        height: ${size}px;
        background: linear-gradient(135deg, ${color} 0%, ${borderColor} 100%);
        border: 3px solid white;
        border-radius: 50%;
        box-shadow: 0 3px 10px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: bold;
        font-size: ${size * 0.35}px;
      ">
        ${isGood ? "✓" : "✗"}
      </div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
};

export function TPSMap({ data, selectedKabupaten, onMarkerClick }: TPSMapProps) {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<L.LayerGroup | null>(null);

  // Initialize map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    // Create map
    const map = L.map(mapContainerRef.current, {
      center: [-6.9175, 107.6191],
      zoom: 9,
      scrollWheelZoom: true,
      zoomControl: true,
    });

    // Add tile layer (OpenStreetMap - free, no API key needed)
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    // Create markers layer group
    markersRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Update markers when data or selection changes
  useEffect(() => {
    if (!mapRef.current || !markersRef.current) return;

    // Clear existing markers
    markersRef.current.clearLayers();

    // Filter data
    const filteredData = (!selectedKabupaten || selectedKabupaten === "all")
      ? data
      : data.filter((item) => item.namaKabupaten === selectedKabupaten);

    // Add markers
    filteredData.forEach((kecamatan) => {
      const isGood = kecamatan.persentaseAda >= 50;
      
      const marker = L.marker([kecamatan.lat, kecamatan.lng], {
        icon: createCustomIcon(isGood),
      });

      // Create popup content
      const popupContent = `
        <div style="min-width: 220px; font-family: system-ui, sans-serif;">
          <div style="border-bottom: 1px solid #e5e7eb; padding-bottom: 8px; margin-bottom: 8px;">
            <h3 style="margin: 0; font-size: 14px; font-weight: 600; color: #1f2937;">
              Kec. ${kecamatan.namaKecamatan}
            </h3>
            <p style="margin: 2px 0 0; font-size: 12px; color: #6b7280;">
              ${kecamatan.namaKabupaten}
            </p>
          </div>
          <div style="font-size: 12px;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
              <span style="color: #6b7280;">Total Desa</span>
              <span style="font-weight: 600;">${kecamatan.totalDesa}</span>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
              <span style="color: #22c55e;">✓ Ada TPS</span>
              <span style="font-weight: 600; color: #22c55e;">${kecamatan.desaAdaTPS}</span>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
              <span style="color: #ef4444;">✗ Tidak Ada TPS</span>
              <span style="font-weight: 600; color: #ef4444;">${kecamatan.desaTidakAdaTPS}</span>
            </div>
            <div style="background: #e5e7eb; border-radius: 4px; height: 8px; overflow: hidden;">
              <div style="background: ${isGood ? '#22c55e' : '#ef4444'}; height: 100%; width: ${Math.min(100, kecamatan.persentaseAda)}%;"></div>
            </div>
            <div style="display: flex; justify-content: space-between; margin-top: 4px;">
              <span style="color: #6b7280;">Coverage</span>
              <span style="font-weight: 600; color: ${isGood ? '#22c55e' : '#ef4444'};">${formatPercentage(kecamatan.persentaseAda)}</span>
            </div>
          </div>
        </div>
      `;

      marker.bindPopup(popupContent);
      
      marker.on("click", () => {
        onMarkerClick?.(kecamatan);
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
        <h4 className="text-xs font-semibold text-gray-800 mb-2">Legenda</h4>
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-green-500 border-2 border-white shadow" />
            <span className="text-xs text-gray-600">TPS ≥ 50%</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-red-500 border-2 border-white shadow" />
            <span className="text-xs text-gray-600">TPS &lt; 50%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
