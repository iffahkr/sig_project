import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { StatCard } from "@/components/ui/stat-card";
import { 
  MapPin, 
  CheckCircle, 
  AlertTriangle, 
  ArrowRight, 
  BarChart3,
  Recycle,
  Factory,
  TrendingUp
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { statistikKabupaten, statistikTotal, formatNumber, formatPercentage } from "@/data/lokasi-tpa";

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 gradient-hero" />
        <video autoPlay muted loop playsInline src="/video/hero.mp4" className="absolute inset-0 opacity-50 w-full" />

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6 leading-tight">
              Terdapat 10.740 sampah/hari di Jawa Barat
              <br />
              <span className="text-primary-foreground/80">Temukan TPA Kamu disini!</span>
            </h1>
            
            
            <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/peta">
                <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 gap-2 px-6 py-6 text-lg shadow-hero">
                  <MapPin className="w-5 h-5" />
                  Lihat Peta TPA
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/statistik">
                <Button size="lg" variant="outline" className="bg-primary-foreground/10 text-primary-foreground hover:border-primary-foreground/10 gap-2 px-6 py-6 text-lg">
                  <BarChart3 className="w-5 h-5" />
                  Lihat Statistik
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex items-start justify-center p-2">
            <motion.div 
              className="w-1.5 h-3 bg-primary-foreground/50 rounded-full"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Statistik TPA Jawa Barat
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Data lokasi dan kapasitas Tempat Pembuangan Akhir (TPA) sampah 
              di Provinsi Jawa Barat.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Total Lokasi TPA"
              value={statistikTotal.totalTPA}
              subtitle="Di seluruh Jawa Barat"
              icon={<Factory className="w-6 h-6" />}
              color="primary"
              delay={0.1}
            />
            <StatCard
              title="TPA Aktif"
              value={statistikTotal.tpaAktif}
              subtitle="Beroperasi normal"
              icon={<CheckCircle className="w-6 h-6" />}
              color="success"
              delay={0.2}
            />
            <StatCard
              title="TPA Hampir Penuh"
              value={statistikTotal.tpaHampirPenuh}
              subtitle="Perlu perhatian"
              icon={<AlertTriangle className="w-6 h-6" />}
              color="warning"
              delay={0.3}
            />
            <StatCard
              title="Rata-rata Terpakai"
              value={formatPercentage(statistikTotal.rataKapasitasTerpakai)}
              subtitle="Kapasitas terpakai"
              icon={<TrendingUp className="w-6 h-6" />}
              color="info"
              delay={0.4}
            />
          </div>
        </div>
      </section>

      {/* Kabupaten Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              TPA per Kabupaten/Kota
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Distribusi lokasi TPA di setiap kabupaten/kota di Jawa Barat.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {statistikKabupaten.map((kabupaten, index) => (
              <motion.div
                key={kabupaten.namaKabupaten}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-xl p-5 shadow-card hover:shadow-card-hover transition-all border border-border"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-foreground">{kabupaten.namaKabupaten}</h3>
                    <p className="text-sm text-muted-foreground">{kabupaten.jumlahTPA} lokasi TPA</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">
                      {formatNumber(kabupaten.totalKapasitas)}
                    </p>
                    <p className="text-xs text-muted-foreground">ton/hari</p>
                  </div>
                </div>
                
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden mb-3">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.min(100, kabupaten.rataKapasitasTerpakai)}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    className={`h-full rounded-full ${
                      kabupaten.rataKapasitasTerpakai >= 80 ? "bg-destructive" : 
                      kabupaten.rataKapasitasTerpakai >= 60 ? "bg-warning" : "bg-success"
                    }`}
                  />
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Kapasitas terpakai</span>
                  <span className={`font-semibold ${
                    kabupaten.rataKapasitasTerpakai >= 80 ? "text-destructive" : 
                    kabupaten.rataKapasitasTerpakai >= 60 ? "text-warning" : "text-success"
                  }`}>
                    {formatPercentage(kabupaten.rataKapasitasTerpakai)}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/statistik">
              <Button variant="outline" className="gap-2">
                Lihat Detail Statistik
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="gradient-primary rounded-2xl p-8 md:p-12 text-center shadow-hero"
          >
            <Recycle className="w-16 h-16 text-primary-foreground/20 mx-auto mb-6" />
            <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
              Temukan TPA Terdekat
            </h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto mb-6">
              Klik marker pada peta untuk melihat informasi detail TPA seperti kapasitas, 
              fasilitas, jam operasional, dan kontak pengelola.
            </p>
            <Link to="/peta">
              <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 gap-2">
                <MapPin className="w-5 h-5" />
                Buka peta
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
