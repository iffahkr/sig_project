export interface TPSData {
  kode_provinsi: number;
  nama_provinsi: string;
  bps_kode_kabupaten_kota: number;
  bps_nama_kabupaten_kota: string;
  bps_kode_kecamatan: number;
  bps_nama_kecamatan: string;
  bps_kode_desa_kelurahan: number;
  bps_nama_desa_kelurahan: string;
  kemendagri_kode_kecamatan: string;
  kemendagri_nama_kecamatan: string;
  kemendagri_kode_desa_kelurahan: string;
  kemendagri_nama_desa_kelurahan: string;
  ketersediaan_tempat_pembuangan_sampah: "ADA" | "TIDAK ADA";
  tahun: number;
  id: number;
}

export interface KecamatanSummary {
  namaKecamatan: string;
  namaKabupaten: string;
  totalDesa: number;
  desaAdaTPS: number;
  desaTidakAdaTPS: number;
  persentaseAda: number;
  lat: number;
  lng: number;
  daftarDesa: {
    nama: string;
    status: "ADA" | "TIDAK ADA";
  }[];
}

export interface KabupatenSummary {
  namaKabupaten: string;
  totalKecamatan: number;
  totalDesa: number;
  desaAdaTPS: number;
  desaTidakAdaTPS: number;
  persentaseAda: number;
}
