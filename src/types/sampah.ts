// Types untuk sistem manajemen sampah

export interface LokasiTPA {
  id: string;
  namaTPA: string;
  kecamatan: string;
  kabupaten: string;
  alamat: string;
  lat: number;
  lng: number;
  kapasitas: number; // dalam ton/hari
  kapasitasTerpakai: number; // persentase
  jenisPengelolaan: "Sanitary Landfill" | "Controlled Landfill" | "Open Dumping" | "TPA 3R";
  status: "Aktif" | "Hampir Penuh" | "Penuh" | "Dalam Perbaikan";
  tahunOperasi: number;
  luasArea: number; // dalam hektar
  fasilitas: string[];
  kontakPengelola: string;
  jamOperasional: string;
}

export interface StatistikKabupaten {
  namaKabupaten: string;
  jumlahTPA: number;
  totalKapasitas: number;
  rataKapasitasTerpakai: number;
  jumlahTPAAktif: number;
  jumlahTPAPenuh: number;
  produksiSampahHarian: number; // ton/hari
}

export interface StatistikTotal {
  totalTPA: number;
  totalKabupaten: number;
  totalKapasitas: number;
  rataKapasitasTerpakai: number;
  tpaAktif: number;
  tpaHampirPenuh: number;
  tpaPenuh: number;
  totalProduksiSampah: number;
}
