import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { StatCard } from "@/components/ui/stat-card";
import { KabupatenTable } from "@/components/statistics/KabupatenTable";
import { TPSPieChart } from "@/components/statistics/TPSPieChart";
import { BarChart3, Building2, MapPin, CheckCircle, XCircle, TrendingUp, Filter } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { sampleKabupatenData, sampleTotalStats, formatNumber, formatPercentage } from "@/utils/sample-data";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

const StatistikPage = () => {
  const [sortBy, setSortBy] = useState<string>("persentase");
  const totalStats = sampleTotalStats;

  const sortedKabupaten = useMemo(() => {
    const sorted = [...sampleKabupatenData];
    if (sortBy === "persentase") sorted.sort((a, b) => b.persentaseAda - a.persentaseAda);
    else if (sortBy === "total") sorted.sort((a, b) => b.totalDesa - a.totalDesa);
    else sorted.sort((a, b) => a.namaKabupaten.localeCompare(b.namaKabupaten));
    return sorted;
  }, [sortBy]);

  const chartData = sortedKabupaten.map((kab) => ({
    name: kab.namaKabupaten.replace("KABUPATEN ", "").replace("KOTA ", ""),
    persentase: kab.persentaseAda,
  }));

  const overallPercentage = (totalStats.desaAdaTPS / totalStats.totalDesa) * 100;

  return (
    <Layout>
      <section className="gradient-hero py-12 md:py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">Statistik Ketersediaan TPS</h1>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">Analisis data Tempat Pembuangan Sampah di Provinsi Jawa Barat.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-8 -mt-10 relative z-10">
        <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Desa" value={formatNumber(totalStats.totalDesa)} icon={<Building2 className="w-6 h-6" />} color="primary" delay={0.1} />
          <StatCard title="Kabupaten/Kota" value={totalStats.totalKabupaten} icon={<MapPin className="w-6 h-6" />} color="info" delay={0.2} />
          <StatCard title="Ada TPS" value={formatNumber(totalStats.desaAdaTPS)} subtitle={formatPercentage(overallPercentage)} icon={<CheckCircle className="w-6 h-6" />} color="success" delay={0.3} />
          <StatCard title="Tanpa TPS" value={formatNumber(totalStats.desaTidakAdaTPS)} icon={<XCircle className="w-6 h-6" />} color="destructive" delay={0.4} />
        </div>
      </section>

      <section className="py-8">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <TPSPieChart adaTPS={totalStats.desaAdaTPS} tidakAdaTPS={totalStats.desaTidakAdaTPS} />
          <div className="lg:col-span-2 bg-card rounded-xl border border-border p-4 shadow-card">
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2"><TrendingUp className="w-5 h-5 text-primary" />Coverage per Kabupaten</h3>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical" margin={{ left: 80 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis type="number" domain={[0, 100]} tickFormatter={(v) => `${v}%`} fontSize={12} />
                  <YAxis dataKey="name" type="category" width={75} fontSize={11} />
                  <Tooltip formatter={(v: number) => [`${v.toFixed(1)}%`, "Coverage"]} />
                  <Bar dataKey="persentase" radius={[0, 4, 4, 0]}>
                    {chartData.map((entry, i) => <Cell key={i} fill={entry.persentase >= 50 ? "hsl(142, 71%, 45%)" : "hsl(0, 84%, 60%)"} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 pb-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">Data Lengkap</h2>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px]"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="persentase">Coverage Tertinggi</SelectItem>
                <SelectItem value="total">Total Desa</SelectItem>
                <SelectItem value="nama">Nama A-Z</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <KabupatenTable data={sortedKabupaten} />
        </div>
      </section>
    </Layout>
  );
};

export default StatistikPage;
