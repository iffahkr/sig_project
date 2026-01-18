import { TPSData, KecamatanSummary, KabupatenSummary } from "@/types/tps";
import { getKoordinat, koordinatKecamatan } from "@/data/koordinat-kecamatan";

// Pre-processed sample data for demonstration
// In production, this would process the full JSON
export const sampleKecamatanData: KecamatanSummary[] = [
  { namaKecamatan: "GUNUNG PUTRI", namaKabupaten: "KABUPATEN BOGOR", totalDesa: 10, desaAdaTPS: 6, desaTidakAdaTPS: 4, persentaseAda: 60, lat: -6.4589, lng: 106.9147, daftarDesa: [{nama: "WANAHERANG", status: "TIDAK ADA"}, {nama: "BOJONG KULUR", status: "ADA"}, {nama: "CIANGSANA", status: "TIDAK ADA"}, {nama: "GUNUNG PUTRI", status: "ADA"}] },
  { namaKecamatan: "CILEUNGSI", namaKabupaten: "KABUPATEN BOGOR", totalDesa: 12, desaAdaTPS: 8, desaTidakAdaTPS: 4, persentaseAda: 66.7, lat: -6.3984, lng: 106.9697, daftarDesa: [{nama: "CILEUNGSI", status: "ADA"}, {nama: "DAYEUH", status: "ADA"}] },
  { namaKecamatan: "CIBINONG", namaKabupaten: "KABUPATEN BOGOR", totalDesa: 13, desaAdaTPS: 10, desaTidakAdaTPS: 3, persentaseAda: 76.9, lat: -6.4789, lng: 106.8547, daftarDesa: [{nama: "CIBINONG", status: "ADA"}] },
  { namaKecamatan: "BANDUNG WETAN", namaKabupaten: "KOTA BANDUNG", totalDesa: 3, desaAdaTPS: 3, desaTidakAdaTPS: 0, persentaseAda: 100, lat: -6.9025, lng: 107.6191, daftarDesa: [{nama: "CITARUM", status: "ADA"}, {nama: "TAMANSARI", status: "ADA"}] },
  { namaKecamatan: "COBLONG", namaKabupaten: "KOTA BANDUNG", totalDesa: 6, desaAdaTPS: 5, desaTidakAdaTPS: 1, persentaseAda: 83.3, lat: -6.8725, lng: 107.6191, daftarDesa: [{nama: "DAGO", status: "ADA"}, {nama: "LEBAK SILIWANGI", status: "ADA"}] },
  { namaKecamatan: "CICENDO", namaKabupaten: "KOTA BANDUNG", totalDesa: 6, desaAdaTPS: 4, desaTidakAdaTPS: 2, persentaseAda: 66.7, lat: -6.9125, lng: 107.5991, daftarDesa: [{nama: "PASIRKALIKI", status: "ADA"}] },
  { namaKecamatan: "BEKASI TIMUR", namaKabupaten: "KOTA BEKASI", totalDesa: 4, desaAdaTPS: 2, desaTidakAdaTPS: 2, persentaseAda: 50, lat: -6.2489, lng: 107.0147, daftarDesa: [{nama: "MARGAHAYU", status: "ADA"}] },
  { namaKecamatan: "BEKASI BARAT", namaKabupaten: "KOTA BEKASI", totalDesa: 5, desaAdaTPS: 3, desaTidakAdaTPS: 2, persentaseAda: 60, lat: -6.2389, lng: 106.9647, daftarDesa: [{nama: "BINTARA", status: "ADA"}] },
  { namaKecamatan: "BEJI", namaKabupaten: "KOTA DEPOK", totalDesa: 6, desaAdaTPS: 5, desaTidakAdaTPS: 1, persentaseAda: 83.3, lat: -6.3689, lng: 106.8247, daftarDesa: [{nama: "PONDOK CINA", status: "ADA"}] },
  { namaKecamatan: "TAROGONG KIDUL", namaKabupaten: "KABUPATEN GARUT", totalDesa: 7, desaAdaTPS: 3, desaTidakAdaTPS: 4, persentaseAda: 42.9, lat: -7.2189, lng: 107.9047, daftarDesa: [{nama: "TAROGONG", status: "ADA"}] },
  { namaKecamatan: "HARJAMUKTI", namaKabupaten: "KOTA CIREBON", totalDesa: 5, desaAdaTPS: 4, desaTidakAdaTPS: 1, persentaseAda: 80, lat: -6.7489, lng: 108.5647, daftarDesa: [{nama: "HARJAMUKTI", status: "ADA"}] },
  { namaKecamatan: "CIKARANG UTARA", namaKabupaten: "KABUPATEN BEKASI", totalDesa: 8, desaAdaTPS: 5, desaTidakAdaTPS: 3, persentaseAda: 62.5, lat: -6.2489, lng: 107.1447, daftarDesa: [{nama: "CIKARANG KOTA", status: "ADA"}] },
];

export const sampleKabupatenData: KabupatenSummary[] = [
  { namaKabupaten: "KOTA BANDUNG", totalKecamatan: 30, totalDesa: 151, desaAdaTPS: 130, desaTidakAdaTPS: 21, persentaseAda: 86.1 },
  { namaKabupaten: "KOTA DEPOK", totalKecamatan: 11, totalDesa: 63, desaAdaTPS: 52, desaTidakAdaTPS: 11, persentaseAda: 82.5 },
  { namaKabupaten: "KOTA CIREBON", totalKecamatan: 5, totalDesa: 22, desaAdaTPS: 18, desaTidakAdaTPS: 4, persentaseAda: 81.8 },
  { namaKabupaten: "KOTA BEKASI", totalKecamatan: 12, totalDesa: 56, desaAdaTPS: 42, desaTidakAdaTPS: 14, persentaseAda: 75.0 },
  { namaKabupaten: "KABUPATEN BOGOR", totalKecamatan: 40, totalDesa: 434, desaAdaTPS: 280, desaTidakAdaTPS: 154, persentaseAda: 64.5 },
  { namaKabupaten: "KABUPATEN BEKASI", totalKecamatan: 23, totalDesa: 187, desaAdaTPS: 112, desaTidakAdaTPS: 75, persentaseAda: 59.9 },
  { namaKabupaten: "KABUPATEN GARUT", totalKecamatan: 42, totalDesa: 424, desaAdaTPS: 180, desaTidakAdaTPS: 244, persentaseAda: 42.5 },
];

export const sampleTotalStats = {
  totalDesa: 5957,
  desaAdaTPS: 3245,
  desaTidakAdaTPS: 2712,
  totalKecamatan: 627,
  totalKabupaten: 27,
};

export function formatNumber(num: number): string {
  return num.toLocaleString("id-ID");
}

export function formatPercentage(num: number): string {
  return num.toFixed(1) + "%";
}
