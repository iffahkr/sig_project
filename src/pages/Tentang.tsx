import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { 
  Info, 
  MapPin, 
  Database, 
  Code, 
  ExternalLink,
  CheckCircle,
  Target,
  Users,
  Lightbulb
} from "lucide-react";
import { Button } from "@/components/ui/button";

const TentangPage = () => {
  const features = [
    {
      icon: MapPin,
      title: "Peta Interaktif",
      description: "Visualisasi lokasi TPS menggunakan Leaflet.js dengan marker yang dapat diklik untuk melihat informasi detail.",
    },
    {
      icon: Database,
      title: "Data BPS",
      description: "Menggunakan data ketersediaan TPS dari Badan Pusat Statistik (BPS) Provinsi Jawa Barat tahun 2019.",
    },
  ];

  const objectives = [
    "Lihat ketersediaan TPS di wilayah Jawa Barat",
    "Identifikasi daerah yang membutuhkan tambahan TPS",
    "Mendukung pengambilan keputusan terkait pengelolaan sampah",
  ];

  return (
    <Layout>
      {/* Header */}
      <section className="gradient-hero py-12 md:py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
              Tentang JClean
            </h1>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Apa itu JClean?
              </h2>
              <p className="text-muted-foreground mb-4">
                <strong className="text-foreground">JClean</strong> adalah aplikasi Sistem Informasi Geografis (GIS) 
                berbasis web yang dikembangkan untuk memvisualisasikan dan menganalisis ketersediaan 
                Tempat Pembuangan Sampah (TPS) di seluruh wilayah Provinsi Jawa Barat.
              </p>
              <p className="text-muted-foreground mb-6">
                Aplikasi ini memanfaatkan data dari Badan Pusat Statistik (BPS) yang mencakup 
                informasi ketersediaan TPS di tingkat desa/kelurahan. Dengan visualisasi peta 
                interaktif, pengguna dapat dengan mudah mengidentifikasi wilayah yang memiliki 
                atau tidak memiliki TPS.
              </p>
              
              <div className="flex items-center gap-4">
                <a href="https://sipsn.kemenlh.go.id/sipsn/" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="gap-2">
                    <ExternalLink className="w-4 h-4" />
                    SIPSN Kemenlh
                  </Button>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">Fitur Utama</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Aplikasi ini dilengkapi dengan berbagai fitur untuk memudahkan analisis dan visualisasi data.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all border border-border"
                >
                  <div className="p-3 rounded-xl gradient-primary w-fit mb-4">
                    <Icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">Teknologi yang Digunakan</h2>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4">
            {[
              { name: "React", color: "bg-info/10 text-info" },
              { name: "TypeScript", color: "bg-primary/10 text-primary" },
              { name: "Tailwind CSS", color: "bg-accent/10 text-accent" },
              { name: "Leaflet.js", color: "bg-success/10 text-success" },
              { name: "Framer Motion", color: "bg-warning/10 text-warning" },
              { name: "Recharts", color: "bg-destructive/10 text-destructive" },
            ].map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={`px-6 py-3 rounded-full font-medium ${tech.color}`}
              >
                {tech.name}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Data Source */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl p-8 md:p-12 shadow-card border border-border max-w-3xl mx-auto text-center"
          >
            <Lightbulb className="w-12 h-12 text-warning mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-foreground mb-4">Sumber Data</h2>
            <p className="text-muted-foreground mb-6">
              Data yang digunakan dalam aplikasi ini bersumber dari{" "}
              <strong className="text-foreground">Badan Pusat Statistik (BPS)</strong> Provinsi Jawa Barat. 
              Data mencakup informasi ketersediaan Tempat Pembuangan Sampah (TPS) di tingkat 
              desa/kelurahan berdasarkan survei tahun 2019.
            </p>
            <p className="text-sm text-muted-foreground">
              Untuk data terbaru dan informasi lebih lengkap, kunjungi website resmi 
              SIPSN Kementerian Lingkungan Hidup.
            </p>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default TentangPage;
