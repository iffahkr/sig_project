import { LokasiTPA, StatistikKabupaten, StatistikTotal } from "@/types/sampah";
import { koordinatKecamatan } from "./koordinat-kecamatan";

// Data lokasi TPA di Jawa Barat
export const dataTPA: LokasiTPA[] = [
  // Kabupaten Bogor
  {
    id: "TPA001",
    namaTPA: "TPA Galuga",
    kecamatan: "CIBINONG",
    kabupaten: "Kabupaten Bogor",
    alamat: "Jl. Raya Galuga, Kec. Cibinong",
    lat: koordinatKecamatan["CIBINONG"].lat,
    lng: koordinatKecamatan["CIBINONG"].lng,
    kapasitas: 850,
    kapasitasTerpakai: 75,
    jenisPengelolaan: "Sanitary Landfill",
    status: "Aktif",
    tahunOperasi: 2005,
    luasArea: 45,
    fasilitas: ["Pengolahan Lindi", "Penimbangan Digital", "Gas Recovery"],
    kontakPengelola: "(0251) 8312345",
    jamOperasional: "06:00 - 18:00 WIB"
  },
  {
    id: "TPA002",
    namaTPA: "TPA Nambo",
    kecamatan: "CILEUNGSI",
    kabupaten: "Kabupaten Bogor",
    alamat: "Desa Nambo, Kec. Cileungsi",
    lat: koordinatKecamatan["CILEUNGSI"].lat,
    lng: koordinatKecamatan["CILEUNGSI"].lng,
    kapasitas: 1200,
    kapasitasTerpakai: 60,
    jenisPengelolaan: "Sanitary Landfill",
    status: "Aktif",
    tahunOperasi: 2015,
    luasArea: 60,
    fasilitas: ["Pengolahan Lindi", "Composting", "Waste to Energy", "Penimbangan Digital"],
    kontakPengelola: "(0251) 8323456",
    jamOperasional: "24 Jam"
  },
  {
    id: "TPA003",
    namaTPA: "TPA Cipayung",
    kecamatan: "CIAWI",
    kabupaten: "Kabupaten Bogor",
    alamat: "Jl. Cipayung Raya, Kec. Ciawi",
    lat: koordinatKecamatan["CIAWI"].lat,
    lng: koordinatKecamatan["CIAWI"].lng,
    kapasitas: 300,
    kapasitasTerpakai: 92,
    jenisPengelolaan: "Controlled Landfill",
    status: "Hampir Penuh",
    tahunOperasi: 1998,
    luasArea: 15,
    fasilitas: ["Pengolahan Lindi", "Penimbangan Manual"],
    kontakPengelola: "(0251) 8334567",
    jamOperasional: "07:00 - 17:00 WIB"
  },

  // Kota Bandung
  {
    id: "TPA004",
    namaTPA: "TPA Sarimukti",
    kecamatan: "CIMENYAN",
    kabupaten: "Kota Bandung",
    alamat: "Jl. Sarimukti, Cimenyan",
    lat: koordinatKecamatan["CIMENYAN"].lat,
    lng: koordinatKecamatan["CIMENYAN"].lng,
    kapasitas: 1500,
    kapasitasTerpakai: 85,
    jenisPengelolaan: "Sanitary Landfill",
    status: "Aktif",
    tahunOperasi: 2006,
    luasArea: 85,
    fasilitas: ["Pengolahan Lindi", "Gas Recovery", "Composting", "Penimbangan Digital", "Bank Sampah"],
    kontakPengelola: "(022) 2501234",
    jamOperasional: "24 Jam"
  },
  {
    id: "TPA005",
    namaTPA: "TPS 3R Coblong",
    kecamatan: "COBLONG",
    kabupaten: "Kota Bandung",
    alamat: "Jl. Siliwangi No. 45, Kec. Coblong",
    lat: koordinatKecamatan["COBLONG"].lat,
    lng: koordinatKecamatan["COBLONG"].lng,
    kapasitas: 50,
    kapasitasTerpakai: 65,
    jenisPengelolaan: "TPA 3R",
    status: "Aktif",
    tahunOperasi: 2018,
    luasArea: 2,
    fasilitas: ["Pemilahan Sampah", "Composting", "Bank Sampah", "Daur Ulang Plastik"],
    kontakPengelola: "(022) 2502345",
    jamOperasional: "08:00 - 16:00 WIB"
  },
  {
    id: "TPA006",
    namaTPA: "TPS 3R Arcamanik",
    kecamatan: "ARCAMANIK",
    kabupaten: "Kota Bandung",
    alamat: "Jl. Cisaranten Kulon, Kec. Arcamanik",
    lat: koordinatKecamatan["ARCAMANIK"].lat,
    lng: koordinatKecamatan["ARCAMANIK"].lng,
    kapasitas: 40,
    kapasitasTerpakai: 55,
    jenisPengelolaan: "TPA 3R",
    status: "Aktif",
    tahunOperasi: 2019,
    luasArea: 1.5,
    fasilitas: ["Pemilahan Sampah", "Composting", "Bank Sampah"],
    kontakPengelola: "(022) 2503456",
    jamOperasional: "08:00 - 16:00 WIB"
  },

  // Kota Bekasi
  {
    id: "TPA007",
    namaTPA: "TPA Sumur Batu",
    kecamatan: "BANTARGEBANG",
    kabupaten: "Kota Bekasi",
    alamat: "Jl. Raya Sumur Batu, Kec. Bantargebang",
    lat: koordinatKecamatan["BANTARGEBANG"].lat,
    lng: koordinatKecamatan["BANTARGEBANG"].lng,
    kapasitas: 3500,
    kapasitasTerpakai: 95,
    jenisPengelolaan: "Sanitary Landfill",
    status: "Hampir Penuh",
    tahunOperasi: 1989,
    luasArea: 110,
    fasilitas: ["Pengolahan Lindi", "Gas Recovery", "Waste to Energy", "Penimbangan Digital", "Laboratorium"],
    kontakPengelola: "(021) 82612345",
    jamOperasional: "24 Jam"
  },
  {
    id: "TPA008",
    namaTPA: "TPS 3R Rawalumbu",
    kecamatan: "RAWALUMBU",
    kabupaten: "Kota Bekasi",
    alamat: "Jl. Perjuangan, Kec. Rawalumbu",
    lat: koordinatKecamatan["RAWALUMBU"].lat,
    lng: koordinatKecamatan["RAWALUMBU"].lng,
    kapasitas: 30,
    kapasitasTerpakai: 70,
    jenisPengelolaan: "TPA 3R",
    status: "Aktif",
    tahunOperasi: 2020,
    luasArea: 1,
    fasilitas: ["Pemilahan Sampah", "Composting", "Bank Sampah"],
    kontakPengelola: "(021) 82623456",
    jamOperasional: "07:00 - 15:00 WIB"
  },

  // Kota Depok
  {
    id: "TPA009",
    namaTPA: "TPA Cipayung Depok",
    kecamatan: "CIPAYUNG",
    kabupaten: "Kota Depok",
    alamat: "Jl. Raya Cipayung, Kec. Cipayung",
    lat: koordinatKecamatan["CIPAYUNG"].lat,
    lng: koordinatKecamatan["CIPAYUNG"].lng,
    kapasitas: 800,
    kapasitasTerpakai: 88,
    jenisPengelolaan: "Controlled Landfill",
    status: "Hampir Penuh",
    tahunOperasi: 2001,
    luasArea: 35,
    fasilitas: ["Pengolahan Lindi", "Composting", "Penimbangan Digital"],
    kontakPengelola: "(021) 77812345",
    jamOperasional: "06:00 - 18:00 WIB"
  },
  {
    id: "TPA010",
    namaTPA: "TPS 3R Beji",
    kecamatan: "BEJI",
    kabupaten: "Kota Depok",
    alamat: "Jl. Margonda Raya, Kec. Beji",
    lat: koordinatKecamatan["BEJI"].lat,
    lng: koordinatKecamatan["BEJI"].lng,
    kapasitas: 25,
    kapasitasTerpakai: 60,
    jenisPengelolaan: "TPA 3R",
    status: "Aktif",
    tahunOperasi: 2021,
    luasArea: 0.8,
    fasilitas: ["Pemilahan Sampah", "Composting", "Bank Sampah", "Edukasi Masyarakat"],
    kontakPengelola: "(021) 77823456",
    jamOperasional: "08:00 - 16:00 WIB"
  },

  // Kabupaten Garut
  {
    id: "TPA011",
    namaTPA: "TPA Pasir Bajing",
    kecamatan: "GARUT KOTA",
    kabupaten: "Kabupaten Garut",
    alamat: "Jl. Pasir Bajing, Kec. Garut Kota",
    lat: koordinatKecamatan["GARUT KOTA"].lat,
    lng: koordinatKecamatan["GARUT KOTA"].lng,
    kapasitas: 400,
    kapasitasTerpakai: 100,
    jenisPengelolaan: "Open Dumping",
    status: "Penuh",
    tahunOperasi: 1995,
    luasArea: 20,
    fasilitas: ["Pengolahan Lindi"],
    kontakPengelola: "(0262) 231234",
    jamOperasional: "07:00 - 17:00 WIB"
  },
  {
    id: "TPA012",
    namaTPA: "TPA Rancaekek",
    kecamatan: "TAROGONG KIDUL",
    kabupaten: "Kabupaten Garut",
    alamat: "Jl. Rancaekek, Kec. Tarogong Kidul",
    lat: koordinatKecamatan["TAROGONG KIDUL"].lat,
    lng: koordinatKecamatan["TAROGONG KIDUL"].lng,
    kapasitas: 250,
    kapasitasTerpakai: 45,
    jenisPengelolaan: "Controlled Landfill",
    status: "Aktif",
    tahunOperasi: 2017,
    luasArea: 12,
    fasilitas: ["Pengolahan Lindi", "Composting"],
    kontakPengelola: "(0262) 232345",
    jamOperasional: "06:00 - 18:00 WIB"
  },

  // Kota Cirebon
  {
    id: "TPA013",
    namaTPA: "TPA Kopiluhur",
    kecamatan: "HARJAMUKTI",
    kabupaten: "Kota Cirebon",
    alamat: "Jl. By Pass Kopi Luhur, Kec. Harjamukti",
    lat: koordinatKecamatan["HARJAMUKTI"].lat,
    lng: koordinatKecamatan["HARJAMUKTI"].lng,
    kapasitas: 350,
    kapasitasTerpakai: 78,
    jenisPengelolaan: "Controlled Landfill",
    status: "Aktif",
    tahunOperasi: 2008,
    luasArea: 18,
    fasilitas: ["Pengolahan Lindi", "Composting", "Penimbangan Digital"],
    kontakPengelola: "(0231) 201234",
    jamOperasional: "06:00 - 18:00 WIB"
  },

  // Kabupaten Bekasi
  {
    id: "TPA014",
    namaTPA: "TPA Burangkeng",
    kecamatan: "CIKARANG TIMUR",
    kabupaten: "Kabupaten Bekasi",
    alamat: "Desa Burangkeng, Kec. Cikarang Timur",
    lat: koordinatKecamatan["CIKARANG TIMUR"].lat,
    lng: koordinatKecamatan["CIKARANG TIMUR"].lng,
    kapasitas: 600,
    kapasitasTerpakai: 68,
    jenisPengelolaan: "Sanitary Landfill",
    status: "Aktif",
    tahunOperasi: 2012,
    luasArea: 30,
    fasilitas: ["Pengolahan Lindi", "Composting", "Penimbangan Digital", "Gas Recovery"],
    kontakPengelola: "(021) 89012345",
    jamOperasional: "24 Jam"
  },
  {
    id: "TPA015",
    namaTPA: "TPS 3R Cikarang",
    kecamatan: "CIKARANG PUSAT",
    kabupaten: "Kabupaten Bekasi",
    alamat: "Jl. Industri Raya, Kec. Cikarang Pusat",
    lat: koordinatKecamatan["CIKARANG PUSAT"].lat,
    lng: koordinatKecamatan["CIKARANG PUSAT"].lng,
    kapasitas: 45,
    kapasitasTerpakai: 58,
    jenisPengelolaan: "TPA 3R",
    status: "Aktif",
    tahunOperasi: 2019,
    luasArea: 1.8,
    fasilitas: ["Pemilahan Sampah", "Composting", "Bank Sampah", "Daur Ulang"],
    kontakPengelola: "(021) 89023456",
    jamOperasional: "08:00 - 16:00 WIB"
  },

  // Kabupaten Bandung
  {
    id: "TPA016",
    namaTPA: "TPA Legok Nangka",
    kecamatan: "SOREANG",
    kabupaten: "Kabupaten Bandung",
    alamat: "Jl. Legok Nangka, Kec. Soreang",
    lat: koordinatKecamatan["SOREANG"].lat,
    lng: koordinatKecamatan["SOREANG"].lng,
    kapasitas: 500,
    kapasitasTerpakai: 72,
    jenisPengelolaan: "Sanitary Landfill",
    status: "Aktif",
    tahunOperasi: 2010,
    luasArea: 25,
    fasilitas: ["Pengolahan Lindi", "Composting", "Penimbangan Digital"],
    kontakPengelola: "(022) 5891234",
    jamOperasional: "06:00 - 18:00 WIB"
  },
  {
    id: "TPA017",
    namaTPA: "TPA Babakan",
    kecamatan: "CILEUNYI",
    kabupaten: "Kabupaten Bandung",
    alamat: "Jl. Babakan Raya, Kec. Cileunyi",
    lat: koordinatKecamatan["CILEUNYI"].lat,
    lng: koordinatKecamatan["CILEUNYI"].lng,
    kapasitas: 300,
    kapasitasTerpakai: 0,
    jenisPengelolaan: "Sanitary Landfill",
    status: "Dalam Perbaikan",
    tahunOperasi: 2015,
    luasArea: 15,
    fasilitas: ["Pengolahan Lindi", "Composting"],
    kontakPengelola: "(022) 5892345",
    jamOperasional: "Tutup Sementara"
  },
];

// Hitung statistik per kabupaten
export const statistikKabupaten: StatistikKabupaten[] = (() => {
  const kabupatenMap = new Map<string, LokasiTPA[]>();
  
  dataTPA.forEach(tpa => {
    const list = kabupatenMap.get(tpa.kabupaten) || [];
    list.push(tpa);
    kabupatenMap.set(tpa.kabupaten, list);
  });
  
  return Array.from(kabupatenMap.entries()).map(([nama, tpaList]) => ({
    namaKabupaten: nama,
    jumlahTPA: tpaList.length,
    totalKapasitas: tpaList.reduce((sum, t) => sum + t.kapasitas, 0),
    rataKapasitasTerpakai: tpaList.reduce((sum, t) => sum + t.kapasitasTerpakai, 0) / tpaList.length,
    jumlahTPAAktif: tpaList.filter(t => t.status === "Aktif").length,
    jumlahTPAPenuh: tpaList.filter(t => t.status === "Penuh" || t.status === "Hampir Penuh").length,
    produksiSampahHarian: tpaList.reduce((sum, t) => sum + (t.kapasitas * t.kapasitasTerpakai / 100), 0)
  })).sort((a, b) => b.jumlahTPA - a.jumlahTPA);
})();

// Statistik total
export const statistikTotal: StatistikTotal = {
  totalTPA: dataTPA.length,
  totalKabupaten: statistikKabupaten.length,
  totalKapasitas: dataTPA.reduce((sum, t) => sum + t.kapasitas, 0),
  rataKapasitasTerpakai: dataTPA.reduce((sum, t) => sum + t.kapasitasTerpakai, 0) / dataTPA.length,
  tpaAktif: dataTPA.filter(t => t.status === "Aktif").length,
  tpaHampirPenuh: dataTPA.filter(t => t.status === "Hampir Penuh").length,
  tpaPenuh: dataTPA.filter(t => t.status === "Penuh").length,
  totalProduksiSampah: dataTPA.reduce((sum, t) => sum + (t.kapasitas * t.kapasitasTerpakai / 100), 0)
};

// Helper functions
export function formatNumber(num: number): string {
  return num.toLocaleString("id-ID");
}

export function formatPercentage(num: number): string {
  return num.toFixed(1) + "%";
}

export function getStatusColor(status: LokasiTPA["status"]): string {
  switch (status) {
    case "Aktif": return "#22c55e";
    case "Hampir Penuh": return "#f59e0b";
    case "Penuh": return "#ef4444";
    case "Dalam Perbaikan": return "#6b7280";
    default: return "#6b7280";
  }
}

export function getJenisColor(jenis: LokasiTPA["jenisPengelolaan"]): string {
  switch (jenis) {
    case "Sanitary Landfill": return "#3b82f6";
    case "Controlled Landfill": return "#8b5cf6";
    case "TPA 3R": return "#22c55e";
    case "Open Dumping": return "#ef4444";
    default: return "#6b7280";
  }
}
