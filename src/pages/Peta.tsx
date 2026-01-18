import { useState } from "react";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { SampahMap } from "@/components/map/SampahMap";
import { Filter, RefreshCw, Factory, CheckCircle, AlertTriangle, Layers, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { dataTPA, statistikKabupaten, statistikTotal, formatNumber, formatPercentage, getStatusColor } from "@/data/lokasi-tpa";
import { LokasiTPA } from "@/types/sampah";

const PetaPage = () => {
  const [selectedKabupaten, setSelectedKabupaten] = useState<string>("all");
  const [selectedTPA, setSelectedTPA] = useState<LokasiTPA | null>(null);

  const kabupatenList = statistikKabupaten.map((k) => k.namaKabupaten).sort();
  const filteredTPA = selectedKabupaten === "all" ? dataTPA : dataTPA.filter((t) => t.kabupaten === selectedKabupaten);

  const currentStats =
    selectedKabupaten === "all"
      ? statistikTotal
      : (() => {
          const filtered = dataTPA.filter((t) => t.kabupaten === selectedKabupaten);
          return {
            totalTPA: filtered.length,
            tpaAktif: filtered.filter((t) => t.status === "Aktif").length,
            tpaHampirPenuh: filtered.filter((t) => t.status === "Hampir Penuh").length,
            tpaPenuh: filtered.filter((t) => t.status === "Penuh").length,
            totalKapasitas: filtered.reduce((sum, t) => sum + t.kapasitas, 0),
            rataKapasitasTerpakai: filtered.length > 0 ? filtered.reduce((sum, t) => sum + t.kapasitasTerpakai, 0) / filtered.length : 0,
          };
        })();

  return (
    <Layout showFooter={false}>
      <div className="h-[calc(100vh-4rem)] flex flex-col">
        {/* Header */}
        <div className="bg-card border-b border-border px-4 py-8">
          <div className="container mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg gradient-primary">
                <Trash2 className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-semibold text-foreground">Peta Lokasi TPA</h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <Select value={selectedKabupaten} onValueChange={setSelectedKabupaten}>
                <SelectTrigger className="w-[200px] h-9">
                  <SelectValue placeholder="Pilih Kabupaten" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Kabupaten/Kota</SelectItem>
                  {kabupatenList.map((kab) => (
                    <SelectItem key={kab} value={kab}>
                      {kab}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSelectedKabupaten("all");
                  setSelectedTPA(null);
                }}
              >
                <RefreshCw className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col lg:flex-row">
          {/* Map */}
          <div className="flex-1 relative">
            <SampahMap data={filteredTPA} selectedKabupaten={selectedKabupaten} onMarkerClick={setSelectedTPA} />
          </div>

          {/* Sidebar */}
          <div className="lg:w-80 bg-card border-l border-border overflow-y-auto max-h-[40vh] lg:max-h-none p-4">
            <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
              <Layers className="w-4 h-4 text-primary" />
              Ringkasan
            </h3>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-secondary/50 rounded-lg p-3">
                <p className="text-xs text-muted-foreground">Total TPA</p>
                <p className="text-xl font-bold">{currentStats.totalTPA}</p>
              </div>
              <div className="bg-secondary/50 rounded-lg p-3">
                <p className="text-xs text-muted-foreground">Kapasitas</p>
                <p className="text-xl font-bold">{formatNumber(currentStats.totalKapasitas)}</p>
                <p className="text-[10px] text-muted-foreground">ton/hari</p>
              </div>
              <div className="bg-success/10 rounded-lg p-3">
                <p className="text-xs text-success flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" /> Aktif
                </p>
                <p className="text-xl font-bold text-success">{currentStats.tpaAktif}</p>
              </div>
              <div className="bg-warning/10 rounded-lg p-3">
                <p className="text-xs text-warning flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" /> Hampir Penuh
                </p>
                <p className="text-xl font-bold text-warning">{currentStats.tpaHampirPenuh}</p>
              </div>
            </div>

            {/* Daftar TPA */}
            <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
              <Factory className="w-4 h-4 text-primary" />
              Daftar TPA
            </h3>
            <div className="space-y-2">
              {filteredTPA.map((tpa) => (
                <motion.div
                  key={tpa.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={`p-3 rounded-lg cursor-pointer transition-all border ${selectedTPA?.id === tpa.id ? "border-primary bg-primary/5" : "border-transparent bg-secondary/30 hover:bg-secondary/50"}`}
                  onClick={() => setSelectedTPA(tpa)}
                >
                  <div className="flex items-start justify-between mb-1">
                    <h4 className="font-medium text-sm">{tpa.namaTPA}</h4>
                    <span className="text-[10px] px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: getStatusColor(tpa.status) }}>
                      {tpa.status}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{tpa.kabupaten}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-muted-foreground">{formatNumber(tpa.kapasitas)} ton/hari</span>
                    <span className="text-xs font-medium" style={{ color: getStatusColor(tpa.status) }}>
                      {formatPercentage(tpa.kapasitasTerpakai)}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Selected TPA Detail */}
            {selectedTPA && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 p-4 bg-primary/5 border border-primary/20 rounded-lg">
                <h4 className="font-semibold text-foreground mb-2">{selectedTPA.namaTPA}</h4>
                <div className="space-y-2 text-sm">
                  <p className="text-muted-foreground">
                    <span className="font-medium text-foreground">Alamat:</span> {selectedTPA.alamat}
                  </p>
                  <p className="text-muted-foreground">
                    <span className="font-medium text-foreground">Jenis:</span> {selectedTPA.jenisPengelolaan}
                  </p>
                  <p className="text-muted-foreground">
                    <span className="font-medium text-foreground">Jam:</span> {selectedTPA.jamOperasional}
                  </p>
                  <p className="text-muted-foreground">
                    <span className="font-medium text-foreground">Kontak:</span> {selectedTPA.kontakPengelola}
                  </p>
                  <div className="pt-2">
                    <p className="text-xs font-medium text-foreground mb-1">Fasilitas:</p>
                    <div className="flex flex-wrap gap-1">
                      {selectedTPA.fasilitas.map((f, i) => (
                        <span key={i} className="text-[10px] px-2 py-0.5 bg-primary/10 text-primary rounded">
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PetaPage;
