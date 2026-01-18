import { TPSData, KecamatanSummary, KabupatenSummary } from "@/types/tps";
import { getKoordinat, koordinatKecamatan } from "@/data/koordinat-kecamatan";

// Process raw TPS data into summaries
export function processTPSData(data: TPSData[]): {
  kecamatanSummaries: KecamatanSummary[];
  kabupatenSummaries: KabupatenSummary[];
  totalStats: {
    totalDesa: number;
    desaAdaTPS: number;
    desaTidakAdaTPS: number;
    totalKecamatan: number;
    totalKabupaten: number;
  };
} {
  // Group by kecamatan
  const kecamatanMap = new Map<string, TPSData[]>();
  
  data.forEach((item) => {
    const key = `${item.bps_nama_kabupaten_kota}-${item.bps_nama_kecamatan}`;
    if (!kecamatanMap.has(key)) {
      kecamatanMap.set(key, []);
    }
    kecamatanMap.get(key)!.push(item);
  });

  // Create kecamatan summaries
  const kecamatanSummaries: KecamatanSummary[] = [];
  
  kecamatanMap.forEach((items, key) => {
    const [namaKabupaten, namaKecamatan] = key.split("-");
    const desaAdaTPS = items.filter(
      (item) => item.ketersediaan_tempat_pembuangan_sampah === "ADA"
    ).length;
    const desaTidakAdaTPS = items.filter(
      (item) => item.ketersediaan_tempat_pembuangan_sampah === "TIDAK ADA"
    ).length;
    
    // Check if kecamatan exists in koordinat
    const hasCoords = koordinatKecamatan[namaKecamatan.toUpperCase()];
    if (!hasCoords) return; // Skip kecamatan without coordinates
    
    const coords = getKoordinat(namaKecamatan);

    kecamatanSummaries.push({
      namaKecamatan,
      namaKabupaten,
      totalDesa: items.length,
      desaAdaTPS,
      desaTidakAdaTPS,
      persentaseAda: (desaAdaTPS / items.length) * 100,
      lat: coords.lat,
      lng: coords.lng,
      daftarDesa: items.map((item) => ({
        nama: item.bps_nama_desa_kelurahan,
        status: item.ketersediaan_tempat_pembuangan_sampah,
      })),
    });
  });

  // Group by kabupaten for kabupaten summaries
  const kabupatenMap = new Map<string, TPSData[]>();
  
  data.forEach((item) => {
    const key = item.bps_nama_kabupaten_kota;
    if (!kabupatenMap.has(key)) {
      kabupatenMap.set(key, []);
    }
    kabupatenMap.get(key)!.push(item);
  });

  const kabupatenSummaries: KabupatenSummary[] = [];
  
  kabupatenMap.forEach((items, namaKabupaten) => {
    const uniqueKecamatan = new Set(items.map((item) => item.bps_nama_kecamatan));
    const desaAdaTPS = items.filter(
      (item) => item.ketersediaan_tempat_pembuangan_sampah === "ADA"
    ).length;
    const desaTidakAdaTPS = items.filter(
      (item) => item.ketersediaan_tempat_pembuangan_sampah === "TIDAK ADA"
    ).length;

    kabupatenSummaries.push({
      namaKabupaten,
      totalKecamatan: uniqueKecamatan.size,
      totalDesa: items.length,
      desaAdaTPS,
      desaTidakAdaTPS,
      persentaseAda: (desaAdaTPS / items.length) * 100,
    });
  });

  // Sort by persentase
  kabupatenSummaries.sort((a, b) => b.persentaseAda - a.persentaseAda);

  // Calculate total stats
  const totalDesa = data.length;
  const desaAdaTPS = data.filter(
    (item) => item.ketersediaan_tempat_pembuangan_sampah === "ADA"
  ).length;
  const desaTidakAdaTPS = data.filter(
    (item) => item.ketersediaan_tempat_pembuangan_sampah === "TIDAK ADA"
  ).length;

  return {
    kecamatanSummaries,
    kabupatenSummaries,
    totalStats: {
      totalDesa,
      desaAdaTPS,
      desaTidakAdaTPS,
      totalKecamatan: kecamatanMap.size,
      totalKabupaten: kabupatenMap.size,
    },
  };
}

// Get status color class
export function getStatusColor(persentase: number): string {
  if (persentase >= 70) return "success";
  if (persentase >= 40) return "warning";
  return "destructive";
}

// Format number with thousand separator
export function formatNumber(num: number): string {
  return num.toLocaleString("id-ID");
}

// Format percentage
export function formatPercentage(num: number): string {
  return num.toFixed(1) + "%";
}
