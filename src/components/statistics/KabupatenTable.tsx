import { motion } from "framer-motion";
import { KabupatenSummary } from "@/types/tps";
import { formatNumber, formatPercentage } from "@/utils/tps-processor";
import { Building2, TrendingUp, TrendingDown } from "lucide-react";

interface KabupatenTableProps {
  data: KabupatenSummary[];
  onSelectKabupaten?: (kabupaten: string) => void;
}

export function KabupatenTable({ data, onSelectKabupaten }: KabupatenTableProps) {
  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden shadow-card">
      <div className="p-4 border-b border-border bg-secondary/30">
        <h3 className="font-semibold text-foreground flex items-center gap-2">
          <Building2 className="w-5 h-5 text-primary" />
          Data per Kabupaten/Kota
        </h3>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-muted/50">
              <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">
                Kabupaten/Kota
              </th>
              <th className="text-center text-xs font-medium text-muted-foreground px-4 py-3">
                Kecamatan
              </th>
              <th className="text-center text-xs font-medium text-muted-foreground px-4 py-3">
                Total Desa
              </th>
              <th className="text-center text-xs font-medium text-muted-foreground px-4 py-3">
                Ada TPS
              </th>
              <th className="text-center text-xs font-medium text-muted-foreground px-4 py-3">
                Coverage
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((kabupaten, index) => {
              const isGood = kabupaten.persentaseAda >= 50;
              
              return (
                <motion.tr
                  key={kabupaten.namaKabupaten}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-border last:border-b-0 hover:bg-secondary/30 cursor-pointer transition-colors"
                  onClick={() => onSelectKabupaten?.(kabupaten.namaKabupaten)}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${isGood ? "bg-success" : "bg-destructive"}`} />
                      <span className="font-medium text-sm text-foreground">
                        {kabupaten.namaKabupaten}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center text-sm text-muted-foreground">
                    {kabupaten.totalKecamatan}
                  </td>
                  <td className="px-4 py-3 text-center text-sm text-muted-foreground">
                    {formatNumber(kabupaten.totalDesa)}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className="text-sm font-medium text-success">
                      {formatNumber(kabupaten.desaAdaTPS)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${isGood ? "bg-success" : "bg-destructive"}`}
                          style={{ width: `${Math.min(100, kabupaten.persentaseAda)}%` }}
                        />
                      </div>
                      <span className={`text-xs font-semibold min-w-[45px] ${isGood ? "text-success" : "text-destructive"}`}>
                        {formatPercentage(kabupaten.persentaseAda)}
                      </span>
                      {isGood ? (
                        <TrendingUp className="w-4 h-4 text-success" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-destructive" />
                      )}
                    </div>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
